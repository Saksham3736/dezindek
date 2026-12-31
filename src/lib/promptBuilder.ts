import { analyzePaletteContrast } from '@/lib/contrast';
import type { DeckRationale, GenerateDeckPayload } from '@/types/deck';

function cleanText(input: string, maxLength: number): string {
  return input
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[^\x20-\x7E\u00A0-\u00FF]/g, '')
    .trim()
    .slice(0, maxLength);
}

function assertHex(hex: string, fallback: string): string {
  const cleaned = hex.trim().toUpperCase();
  return /^#[0-9A-F]{6}$/.test(cleaned) ? cleaned : fallback;
}

export function sanitizePayload(payload: GenerateDeckPayload): GenerateDeckPayload {
  return {
    projectName: cleanText(payload.projectName, 40) || 'Untitled Project',
    purpose: cleanText(payload.purpose, 60) || 'Digital Product',
    audience: cleanText(payload.audience, 80) || 'Modern creators & builders',
    vibe: cleanText(payload.vibe, 140) || 'Clean, high-contrast, modern',
    colors: {
      primary: assertHex(payload.colors.primary, '#6366F1'),
      secondary: assertHex(payload.colors.secondary, '#06B6D4'),
      accent: assertHex(payload.colors.accent, '#F59E0B'),
      neutral: assertHex(payload.colors.neutral, '#09090B'),
    },
    typography: {
      heading: cleanText(payload.typography.heading, 40) || 'Space Grotesk',
      body: cleanText(payload.typography.body, 40) || 'Inter',
      mono: cleanText(payload.typography.mono, 40) || 'JetBrains Mono',
    },
    styles: payload.styles.slice(0, 2).map((s) => cleanText(s, 36)).filter(Boolean),
    radius: payload.radius,
    shadow: payload.shadow,
  };
}

export const RATIONALE_SYSTEM_INSTRUCTION =
  'You are a senior UI/UX Design Systems Architect. Given a project context, 4-color palette, 3-font typography pairing, and visual style tokens, return a concise, practical design system summary strictly in valid JSON. Do not include markdown fences or commentary outside the JSON.';

export function buildRationalePrompt(raw: GenerateDeckPayload): string {
  const spec = sanitizePayload(raw);
  return `Analyze this design system specification and return structured usage guidelines:

- Project Name: ${spec.projectName}
- Purpose / Industry: ${spec.purpose}
- Target Audience: ${spec.audience}
- Vibe / Tone: ${spec.vibe}
- Colors:
  - Primary: ${spec.colors.primary}
  - Secondary: ${spec.colors.secondary}
  - Accent: ${spec.colors.accent}
  - Neutral / Background: ${spec.colors.neutral}
- Typography:
  - Display / Heading: ${spec.typography.heading}
  - Body Text: ${spec.typography.body}
  - Monospace / UI Labels: ${spec.typography.mono}
- Visual Style: ${spec.styles.join(' + ')}
- Border Radius: ${spec.radius}
- Shadow / Elevation: ${spec.shadow}

Return strictly this JSON structure:
{
  "summary": "1-2 sentence overview of why this system fits the purpose and audience.",
  "colorUsage": {
    "primary": "Specific UI usage rule (e.g., primary CTAs, active indicators).",
    "secondary": "Specific UI usage rule (e.g., secondary buttons, charts, highlights).",
    "accent": "Specific UI usage rule (e.g., alerts, badges, micro-accents).",
    "neutral": "Specific UI usage rule (e.g., canvas background, surfaces)."
  },
  "typographyRule": "1 sentence on pairing hierarchy and recommended spacing/weight.",
  "accessibilityNote": "Brief note on contrast pairing and readability best practices."
}`;
}

export function buildInfographicPrompt(raw: GenerateDeckPayload): string {
  const spec = sanitizePayload(raw);
  const stylesLabel = spec.styles.join(' + ');

  return `Create a clean, modern, high-resolution UI/UX design system infographic poster (aspect ratio 16:9) for a "${spec.purpose}" project named "${spec.projectName}" aimed at "${spec.audience}".

Aesthetic & Layout Direction:
- Visual style: ${stylesLabel}
- Overall mood: ${spec.vibe}
- UI component corners: ${spec.radius} corners with ${spec.shadow} elevation.
- Clean Swiss-inspired modular bento grid layout, generous whitespace, crisp thin dividers, presentation-ready Behance/Dribbble showcase quality.

Strict Color Palette (use ONLY these core colors accurately):
- Primary: ${spec.colors.primary}
- Secondary: ${spec.colors.secondary}
- Accent: ${spec.colors.accent}
- Background / Neutral: ${spec.colors.neutral}

Required Visual Sections in the Infographic:
1. Header Block: Bold title "${spec.projectName}" with subtitle "${spec.purpose} Design System".
2. Color Palette Swatches: Four large side-by-side color blocks showing ${spec.colors.primary}, ${spec.colors.secondary}, ${spec.colors.accent}, and ${spec.colors.neutral} with clean label spacing.
3. Typography Specimen: Visual hierarchy blocks demonstrating Heading style (${spec.typography.heading}), Body text (${spec.typography.body}), and Monospace/UI label (${spec.typography.mono}).
4. Sample UI Components: Mini preview cards showing a Primary button, Secondary button, Badge tag, Input field, and a small stat card styled with ${spec.radius} corners and ${spec.shadow} depth.
5. Mood & Style Tags: Subtle visual swatches reflecting "${stylesLabel}".

Quality Constraints:
- Flat front-facing graphic design poster (no angled mockup, no hands, no laptop frame, no desk background).
- Ultra-sharp vector-like clarity, balanced alignment, minimal text density, zero watermarks.`;
}

export function buildLocalFallbackRationale(raw: GenerateDeckPayload): DeckRationale {
  const spec = sanitizePayload(raw);
  const contrast = analyzePaletteContrast(spec.colors.primary, spec.colors.neutral);
  const styleText = spec.styles.join(' & ') || 'Modern UI';

  return {
    summary: `A cohesive ${styleText.toLowerCase()} system crafted for ${spec.projectName} (${spec.purpose}), tuned for ${spec.audience} with a ${spec.vibe.toLowerCase()} tone.`,
    colorUsage: {
      primary: `Reserve ${spec.colors.primary} for primary CTAs, active stepper states, and core interactive focus points.`,
      secondary: `Apply ${spec.colors.secondary} across secondary actions, data visualizations, links, and supportive surfaces.`,
      accent: `Use ${spec.colors.accent} sparingly for badges, alerts, live indicators, and key conversion highlights.`,
      neutral: `Anchor the layout with ${spec.colors.neutral} as the primary canvas, letting content and hierarchy breathe.`,
    },
    typographyRule: `Pair ${spec.typography.heading} (-0.02em tight tracking) for headings with ${spec.typography.body} (1.6 line-height) for body copy and uppercase ${spec.typography.mono} for tokens, metrics, and UI labels.`,
    accessibilityNote: contrast.passesAA
      ? `Primary vs. Neutral achieves ${contrast.ratio}:1 (${contrast.rating}). Use ${contrast.recommendedTextOnPrimary} text inside Primary buttons for crisp readability.`
      : `Primary vs. Neutral measures ${contrast.ratio}:1 (${contrast.rating}). Pair body copy with ${contrast.recommendedTextOnNeutral} on Neutral surfaces and ${contrast.recommendedTextOnPrimary} inside Primary buttons to meet WCAG AA.`,
  };
}
