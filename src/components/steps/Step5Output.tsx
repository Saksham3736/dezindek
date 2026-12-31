'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Download,
  Maximize2,
  Printer,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { useDeckStore } from '@/store/useDeckStore';
import { buildGoogleFontsHref, getFontFamilyCss } from '@/data/fonts';
import { getRadiusSpec, getShadowSpec } from '@/data/styles';
import { hexToRgba, pickReadableText } from '@/lib/contrast';
import { buildLocalFallbackRationale } from '@/lib/promptBuilder';
import { ContrastBadge } from '@/components/shared/ContrastBadge';
import { CodeExportPanel } from '@/components/shared/CodeExportPanel';
import type { GenerateDeckPayload } from '@/types/deck';

const LOADING_MESSAGES = [
  'Analyzing project context & audience...',
  'Composing 4-color hierarchy & WCAG ratios...',
  'Pairing display, body & monospace specimens...',
  'Rendering presentation-ready infographic poster...',
];

interface Step5OutputProps {
  onRegenerate: () => void;
}

export function Step5Output({ onRegenerate }: Step5OutputProps) {
  const projectName = useDeckStore((s) => s.projectName);
  const purpose = useDeckStore((s) => s.purpose);
  const audience = useDeckStore((s) => s.audience);
  const vibe = useDeckStore((s) => s.vibe);
  const colors = useDeckStore((s) => s.colors);
  const typography = useDeckStore((s) => s.typography);
  const styles = useDeckStore((s) => s.styles);
  const radius = useDeckStore((s) => s.radius);
  const shadow = useDeckStore((s) => s.shadow);
  const result = useDeckStore((s) => s.result);
  const isGenerating = useDeckStore((s) => s.isGenerating);
  const error = useDeckStore((s) => s.error);

  const [viewMode, setViewMode] = useState<'poster' | 'spec'>('spec');
  const [zoomOpen, setZoomOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [loadingIdx, setLoadingIdx] = useState(0);
  const specCardRef = useRef<HTMLDivElement>(null);

  const payload: GenerateDeckPayload = {
    projectName,
    purpose,
    audience,
    vibe,
    colors: {
      primary: colors.primary,
      secondary: colors.secondary,
      accent: colors.accent,
      neutral: colors.neutral,
    },
    typography,
    styles,
    radius,
    shadow,
  };

  // Ensure the 3 selected Google Fonts are loaded (even if user jumped directly to Step 5)
  useEffect(() => {
    const href = buildGoogleFontsHref([typography.heading, typography.body, typography.mono]);
    const id = 'dezindek-spec-fonts';
    let link = document.getElementById(id) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    }
    if (link.href !== href) {
      link.href = href;
    }
  }, [typography.heading, typography.body, typography.mono]);

  // Switch to AI poster view automatically if an image is returned
  useEffect(() => {
    if (result?.imageBase64) {
      setViewMode('poster');
    } else if (result) {
      setViewMode('spec');
    }
  }, [result]);

  useEffect(() => {
    if (!isGenerating) return;
    const timer = setInterval(() => {
      setLoadingIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [isGenerating]);

  const rationale = result?.rationale ?? buildLocalFallbackRationale(payload);
  const onNeutral = pickReadableText(colors.neutral);
  const onPrimary = pickReadableText(colors.primary);
  const onSecondary = pickReadableText(colors.secondary);
  const onAccent = pickReadableText(colors.accent);
  const borderColor = hexToRgba(onNeutral, 0.14);
  const subtleSurface = hexToRgba(onNeutral, 0.055);
  const mutedText = hexToRgba(onNeutral, 0.68);
  const radiusSpec = getRadiusSpec(radius);
  const shadowSpec = getShadowSpec(shadow);

  async function handleDownloadPng() {
    if (viewMode === 'poster' && result?.imageBase64) {
      const link = document.createElement('a');
      link.download = `${(projectName || 'dezindek').toLowerCase().replace(/\s+/g, '-')}-ai-poster.png`;
      link.href = result.imageBase64;
      link.click();
      return;
    }

    if (!specCardRef.current) return;
    setIsDownloading(true);
    const filename = `${(projectName || 'dezindek').toLowerCase().replace(/\s+/g, '-')}-spec-card.png`;
    try {
      // Fetch only the 3 active Google Font CSS rules directly so html-to-image
      // never hits cross-origin SecurityError when scanning document.styleSheets.
      let fontEmbedCSS = '';
      try {
        const fontUrl = buildGoogleFontsHref([typography.heading, typography.body, typography.mono]);
        const fontRes = await fetch(fontUrl);
        if (fontRes.ok) {
          fontEmbedCSS = await fontRes.text();
        }
      } catch {
        fontEmbedCSS = '';
      }

      const dataUrl = await toPng(specCardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: colors.neutral,
        ...(fontEmbedCSS ? { fontEmbedCSS } : { skipFonts: true }),
      });
      const link = document.createElement('a');
      link.download = filename;
      link.href = dataUrl;
      link.click();
    } catch {
      // Final safe fallback: skip font embedding completely if any sheet blocks access
      try {
        const dataUrl = await toPng(specCardRef.current, {
          cacheBust: true,
          pixelRatio: 2,
          backgroundColor: colors.neutral,
          skipFonts: true,
        });
        const link = document.createElement('a');
        link.download = filename;
        link.href = dataUrl;
        link.click();
      } catch (fallbackErr) {
        console.error('PNG export failed:', fallbackErr);
      }
    } finally {
      setIsDownloading(false);
    }
  }

  function handlePrintPdf() {
    window.print();
  }

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-28 space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] mb-2">
            Step 05 of 05 · Deliverable &amp; Export
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
            {projectName || 'DEZINDEK'} Design Deck
          </h1>
        </div>

        {/* AI Poster / Exact Spec Toggle */}
        <div className="inline-flex self-start sm:self-auto rounded-full border border-[#27272A] bg-[#121215] p-1">
          <button
            type="button"
            onClick={() => setViewMode('poster')}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              viewMode === 'poster'
                ? 'bg-white text-[#09090B]'
                : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
            }`}
          >
            AI Poster
          </button>
          <button
            type="button"
            onClick={() => setViewMode('spec')}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              viewMode === 'spec'
                ? 'bg-white text-[#09090B]'
                : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
            }`}
          >
            Exact Spec Card (HTML)
          </button>
        </div>
      </div>

      {/* Status notice if fallback or error */}
      {(result?.status === 'fallback' || result?.status === 'partial' || error) && !isGenerating && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
          <p>
            {error ||
              result?.message ||
              'Showing the exact HTML/CSS Spec Card and local export tokens. Add GEMINI_API_KEY in .env.local to enable live Gemini poster generation.'}
          </p>
        </div>
      )}

      {/* 2-Column Deliverable Screen: Left ~65% (8/12) | Right ~35% (4/12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (Poster / Exact HTML Spec Card) */}
        <div className="lg:col-span-8 space-y-3">
          {isGenerating ? (
            <div className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#121215] aspect-[16/10] flex flex-col items-center justify-center p-6 text-center shimmer-overlay">
              <div className="relative z-10 flex flex-col items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#27272A] bg-[#1A1A1F]">
                  <Sparkles className="h-5 w-5 text-white animate-pulse" />
                </span>
                <p className="font-display text-lg font-bold text-[#F4F4F5]">
                  Generating your DEZINDEK deck
                </p>
                <p className="font-mono text-xs text-[#A1A1AA]">
                  {LOADING_MESSAGES[loadingIdx]}
                </p>
              </div>
            </div>
          ) : viewMode === 'poster' && result?.imageBase64 ? (
            <div className="group relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#121215]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={result.imageBase64}
                alt={`${projectName} AI-generated infographic poster`}
                onClick={() => setZoomOpen(true)}
                className="w-full h-auto object-cover cursor-zoom-in"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Zoom Poster
              </button>
            </div>
          ) : (
            /* Exact HTML Spec Card (always crisp, exact hex codes & font names, PNG-exportable) */
            <div
              ref={specCardRef}
              className="overflow-hidden rounded-2xl border p-6 sm:p-8 space-y-6 transition-colors"
              style={{
                backgroundColor: colors.neutral,
                borderColor,
                color: onNeutral,
              }}
            >
              {/* Poster Header */}
              <div
                className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-5"
                style={{ borderColor }}
              >
                <div>
                  <span
                    className="text-[10px] uppercase tracking-[0.2em]"
                    style={{
                      color: mutedText,
                      fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                    }}
                  >
                    DEZINDEK SPEC SHEET · {styles.join(' + ')}
                  </span>
                  <h2
                    className="mt-1.5 text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-none"
                    style={{ fontFamily: getFontFamilyCss(typography.heading, 'heading') }}
                  >
                    {projectName || 'Untitled Project'}
                  </h2>
                  <p
                    className="mt-2 text-sm"
                    style={{
                      color: mutedText,
                      fontFamily: getFontFamilyCss(typography.body, 'body'),
                    }}
                  >
                    {purpose} · For {audience}
                  </p>
                </div>

                <div
                  className="inline-flex self-start sm:self-end items-center px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: colors.accent,
                    color: onAccent,
                    borderRadius: radiusSpec.cssValue,
                    fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                  }}
                >
                  {radiusSpec.label} · {shadowSpec.label}
                </div>
              </div>

              {/* Section 1: 4-Color Swatch Blocks */}
              <div>
                <p
                  className="mb-3 text-[10px] uppercase tracking-[0.18em]"
                  style={{
                    color: mutedText,
                    fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                  }}
                >
                  01 / Core Palette
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { role: 'Primary', hex: colors.primary },
                    { role: 'Secondary', hex: colors.secondary },
                    { role: 'Accent', hex: colors.accent },
                    { role: 'Neutral', hex: colors.neutral },
                  ].map((swatch) => {
                    const ink = pickReadableText(swatch.hex);
                    return (
                      <div
                        key={swatch.role}
                        className="flex flex-col justify-between p-3.5 h-28 border"
                        style={{
                          backgroundColor: swatch.hex,
                          color: ink,
                          borderColor: hexToRgba(ink, 0.16),
                          borderRadius: radiusSpec.cssValue === '9999px' ? '16px' : radiusSpec.cssValue,
                          boxShadow: shadowSpec.cssValue,
                        }}
                      >
                        <span
                          className="text-[10px] uppercase tracking-wider opacity-80"
                          style={{ fontFamily: getFontFamilyCss(typography.mono, 'mono') }}
                        >
                          {swatch.role}
                        </span>
                        <span
                          className="text-sm font-semibold uppercase"
                          style={{ fontFamily: getFontFamilyCss(typography.mono, 'mono') }}
                        >
                          {swatch.hex}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Section 2: Typography + Sample UI Components */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Typography Specimen */}
                <div
                  className="p-4 border space-y-3"
                  style={{
                    backgroundColor: subtleSurface,
                    borderColor,
                    borderRadius: radiusSpec.cssValue === '9999px' ? '18px' : radiusSpec.cssValue,
                  }}
                >
                  <p
                    className="text-[10px] uppercase tracking-[0.18em]"
                    style={{
                      color: mutedText,
                      fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                    }}
                  >
                    02 / Typography
                  </p>
                  <div>
                    <p
                      className="text-2xl font-bold leading-tight"
                      style={{ fontFamily: getFontFamilyCss(typography.heading, 'heading') }}
                    >
                      Aa — {typography.heading}
                    </p>
                    <p
                      className="mt-1 text-xs"
                      style={{
                        color: mutedText,
                        fontFamily: getFontFamilyCss(typography.body, 'body'),
                      }}
                    >
                      Body: {typography.body} · Clear, balanced reading rhythm at 14–16px.
                    </p>
                    <p
                      className="mt-1.5 text-[11px] uppercase tracking-wider"
                      style={{
                        color: colors.primary,
                        fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                      }}
                    >
                      Mono: {typography.mono} · 0123456789
                    </p>
                  </div>
                </div>

                {/* UI Component Kit Preview */}
                <div
                  className="p-4 border space-y-3"
                  style={{
                    backgroundColor: subtleSurface,
                    borderColor,
                    borderRadius: radiusSpec.cssValue === '9999px' ? '18px' : radiusSpec.cssValue,
                  }}
                >
                  <p
                    className="text-[10px] uppercase tracking-[0.18em]"
                    style={{
                      color: mutedText,
                      fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                    }}
                  >
                    03 / UI Components
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="px-3.5 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: colors.primary,
                        color: onPrimary,
                        borderRadius: radiusSpec.cssValue,
                        boxShadow: shadowSpec.cssValue,
                        fontFamily: getFontFamilyCss(typography.body, 'body'),
                      }}
                    >
                      Primary CTA
                    </span>
                    <span
                      className="px-3.5 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: colors.secondary,
                        color: onSecondary,
                        borderRadius: radiusSpec.cssValue,
                        fontFamily: getFontFamilyCss(typography.body, 'body'),
                      }}
                    >
                      Secondary
                    </span>
                    <span
                      className="px-2.5 py-1 text-[10px] font-semibold uppercase"
                      style={{
                        backgroundColor: colors.accent,
                        color: onAccent,
                        borderRadius: radiusSpec.cssValue,
                        fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                      }}
                    >
                      Badge
                    </span>
                  </div>
                  <div
                    className="flex items-center justify-between border px-3 py-2 text-xs"
                    style={{
                      borderColor,
                      color: mutedText,
                      borderRadius: radiusSpec.cssValue,
                      fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                    }}
                  >
                    <span>Input field token</span>
                    <span>{radiusSpec.px}</span>
                  </div>
                </div>
              </div>

              {/* Poster Footer */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[10px] uppercase tracking-wider"
                style={{
                  borderColor,
                  color: mutedText,
                  fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                }}
              >
                <span>{vibe}</span>
                <span>Generated with DEZINDEK</span>
              </div>
            </div>
          )}

          {/* Switch hint if viewing AI Poster tab without image */}
          {viewMode === 'poster' && !result?.imageBase64 && !isGenerating && (
            <p className="text-xs text-[#71717A] px-1">
              No AI poster image returned for this run — displaying the exact HTML Spec Card above.
            </p>
          )}
        </div>

        {/* RIGHT COLUMN (Rationale, WCAG, Export Code, Actions) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Primary Export Buttons */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isDownloading || isGenerating}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#09090B] hover:bg-zinc-200 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              {isDownloading ? 'Exporting...' : 'Download PNG'}
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-[#121215] px-4 py-2.5 text-xs font-medium text-[#F4F4F5] hover:bg-[#1A1A1F] transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / PDF
            </button>
          </div>

          <button
            type="button"
            onClick={onRegenerate}
            disabled={isGenerating}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-[#121215] px-4 py-2.5 text-xs font-medium text-[#F4F4F5] hover:bg-[#1A1A1F] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Generating...' : 'Regenerate with Gemini AI'}
          </button>

          {/* WCAG Contrast Badge */}
          <ContrastBadge primary={colors.primary} neutral={colors.neutral} />

          {/* Design Rationale Card */}
          <div className="rounded-xl border border-[#27272A] bg-[#121215] p-4 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
              Design Rationale
            </h3>
            <p className="text-xs leading-relaxed text-[#E4E4E7]">{rationale.summary}</p>

            <div className="space-y-2 border-t border-[#27272A] pt-3">
              {([
                { key: 'primary', label: 'Primary', hex: colors.primary },
                { key: 'secondary', label: 'Secondary', hex: colors.secondary },
                { key: 'accent', label: 'Accent', hex: colors.accent },
                { key: 'neutral', label: 'Neutral', hex: colors.neutral },
              ] as const).map((item) => (
                <div key={item.key} className="flex items-start gap-2.5 text-[11px]">
                  <span
                    className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border border-white/20"
                    style={{ backgroundColor: item.hex }}
                  />
                  <p className="text-[#A1A1AA] leading-snug">
                    <span className="font-medium text-[#F4F4F5]">{item.label}:</span>{' '}
                    {rationale.colorUsage[item.key]}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-[#27272A] pt-3 space-y-1.5 text-[11px] text-[#A1A1AA]">
              <p>
                <span className="font-medium text-[#F4F4F5]">Type Rule:</span>{' '}
                {rationale.typographyRule}
              </p>
              <p>
                <span className="font-medium text-[#F4F4F5]">Accessibility:</span>{' '}
                {rationale.accessibilityNote}
              </p>
            </div>
          </div>

          {/* Copyable CSS & Tailwind Code Panel */}
          <CodeExportPanel spec={payload} />
        </div>
      </div>

      {/* Lightbox Modal for Zooming AI Poster */}
      {zoomOpen && result?.imageBase64 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed AI poster preview"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom modal"
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/80 p-2 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.imageBase64}
            alt={`${projectName} zoomed poster`}
            className="max-h-[90vh] max-w-[95vw] rounded-xl border border-white/10 object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
