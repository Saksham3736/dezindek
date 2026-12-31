import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import {
  RATIONALE_SYSTEM_INSTRUCTION,
  buildInfographicPrompt,
  buildLocalFallbackRationale,
  buildRationalePrompt,
  sanitizePayload,
} from '@/lib/promptBuilder';
import type { DeckRationale, GeneratedDeckResult } from '@/types/deck';

const hexSchema = z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color');

const generateDeckSchema = z.object({
  projectName: z.string().min(1).max(60),
  purpose: z.string().min(1).max(80),
  audience: z.string().min(1).max(120),
  vibe: z.string().min(1).max(200),
  colors: z.object({
    primary: hexSchema,
    secondary: hexSchema,
    accent: hexSchema,
    neutral: hexSchema,
  }),
  typography: z.object({
    heading: z.string().min(1).max(60),
    body: z.string().min(1).max(60),
    mono: z.string().min(1).max(60),
  }),
  styles: z.array(z.string().min(1)).min(1).max(2),
  radius: z.enum(['sharp', 'subtle', 'rounded', 'pill']),
  shadow: z.enum(['flat', 'soft', 'elevated']),
});

function parseRationaleJson(raw: string | undefined, fallback: DeckRationale): DeckRationale {
  if (!raw) return fallback;
  try {
    const cleaned = raw.replace(/```json\s*|```/gi, '').trim();
    const parsed = JSON.parse(cleaned) as Partial<DeckRationale>;
    if (!parsed.summary || !parsed.colorUsage) return fallback;
    return {
      summary: parsed.summary || fallback.summary,
      colorUsage: {
        primary: parsed.colorUsage.primary || fallback.colorUsage.primary,
        secondary: parsed.colorUsage.secondary || fallback.colorUsage.secondary,
        accent: parsed.colorUsage.accent || fallback.colorUsage.accent,
        neutral: parsed.colorUsage.neutral || fallback.colorUsage.neutral,
      },
      typographyRule: parsed.typographyRule || fallback.typographyRule,
      accessibilityNote: parsed.accessibilityNote || fallback.accessibilityNote,
    };
  } catch {
    return fallback;
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = generateDeckSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed. Ensure all fields are filled and hex colors match #RRGGBB.',
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const spec = sanitizePayload(parsed.data);
  const localFallbackRationale = buildLocalFallbackRationale(spec);
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    const fallbackResult: GeneratedDeckResult = {
      status: 'fallback',
      imageBase64: null,
      rationale: localFallbackRationale,
      message:
        'GEMINI_API_KEY is not configured in .env.local — displaying the crisp Exact Spec Card (HTML) and instant local CSS/Tailwind export.',
      generatedAt: new Date().toISOString(),
    };
    return NextResponse.json(fallbackResult, { status: 200 });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const textModels = Array.from(
      new Set([
        process.env.GEMINI_TEXT_MODEL || 'gemini-3.5-flash-lite',
        'gemini-3.5-flash',
        'gemini-3.1-flash-lite',
        'gemini-flash-latest',
      ]),
    );
    const imageModel = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';

    // 1. Structured rationale JSON call (with automatic model fallback on 404/503)
    let rationale = localFallbackRationale;
    let rationaleGenerated = false;
    let usedTextModel = '';
    for (const modelName of textModels) {
      try {
        const textResponse = await ai.models.generateContent({
          model: modelName,
          contents: buildRationalePrompt(spec),
          config: {
            systemInstruction: RATIONALE_SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
          },
        });
        if (textResponse.text) {
          rationale = parseRationaleJson(textResponse.text, localFallbackRationale);
          rationaleGenerated = true;
          usedTextModel = modelName;
          break;
        }
      } catch (textErr) {
        console.warn(`Gemini rationale failed for ${modelName}:`, textErr instanceof Error ? textErr.message : textErr);
      }
    }

    // 2. Visual infographic poster call
    let imageBase64: string | null = null;
    let imageQuotaIssue = false;
    try {
      const imgResponse = await ai.models.generateContent({
        model: imageModel,
        contents: buildInfographicPrompt(spec),
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      });

      const candidates = imgResponse.candidates ?? [];
      for (const candidate of candidates) {
        const parts = candidate.content?.parts ?? [];
        for (const part of parts) {
          if (part.inlineData?.data && part.inlineData?.mimeType?.startsWith('image/')) {
            imageBase64 = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            break;
          }
        }
        if (imageBase64) break;
      }
    } catch (imgErr) {
      const errMsg = imgErr instanceof Error ? imgErr.message : String(imgErr);
      if (errMsg.includes('429') || errMsg.toLowerCase().includes('quota') || errMsg.includes('RESOURCE_EXHAUSTED')) {
        imageQuotaIssue = true;
      }
      console.warn(`Gemini image generation failed for ${imageModel}:`, errMsg);
    }

    const status = imageBase64 ? 'success' : rationaleGenerated ? 'partial' : 'fallback';
    const message = imageBase64
      ? undefined
      : rationaleGenerated
        ? imageQuotaIssue
          ? `Live Gemini rationale generated via ${usedTextModel}. Image generation (${imageModel}) requires billing/quota on your API key — showing Exact Spec Card (HTML) for crisp PNG/PDF export.`
          : `Live Gemini rationale generated via ${usedTextModel}. Image poster was unavailable — toggle to Exact Spec Card (HTML) for crisp export.`
        : 'Live Gemini API calls did not succeed — displaying local rationale and Exact Spec Card (HTML). Check server logs for details.';

    const result: GeneratedDeckResult = {
      status,
      imageBase64,
      rationale,
      message,
      generatedAt: new Date().toISOString(),
    };

    return NextResponse.json(result, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    const isRateLimit = message.includes('429') || message.toLowerCase().includes('quota');

    if (isRateLimit) {
      return NextResponse.json(
        {
          status: 'fallback',
          imageBase64: null,
          rationale: localFallbackRationale,
          message:
            'Gemini rate limit reached. Please retry in a moment — your Exact Spec Card (HTML) and code exports are ready below.',
          generatedAt: new Date().toISOString(),
        } satisfies GeneratedDeckResult,
        { status: 429 },
      );
    }

    return NextResponse.json(
      {
        status: 'fallback',
        imageBase64: null,
        rationale: localFallbackRationale,
        message: `Live Gemini call fell back to local spec sheet (${message}).`,
        generatedAt: new Date().toISOString(),
      } satisfies GeneratedDeckResult,
      { status: 200 },
    );
  }
}
