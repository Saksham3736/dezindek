'use client';

import { useEffect, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  ALL_FONTS,
  BODY_FONTS,
  HEADING_FONTS,
  MONO_FONTS,
  buildGoogleFontsHref,
  getFontFamilyCss,
  type FontCategory,
  type FontOption,
} from '@/data/fonts';
import { useDeckStore } from '@/store/useDeckStore';
import { hexToRgba, pickReadableText } from '@/lib/contrast';
import { getRadiusSpec } from '@/data/styles';

const TABS: { key: FontCategory; label: string; desc: string; options: FontOption[] }[] = [
  { key: 'heading', label: 'Display / Heading', desc: 'Hero titles, section anchors', options: HEADING_FONTS },
  { key: 'body', label: 'Body Text', desc: 'Paragraphs, UI copy, descriptions', options: BODY_FONTS },
  { key: 'mono', label: 'Monospace / UI', desc: 'Hex tokens, badges, metrics', options: MONO_FONTS },
];

export function Step3Typography() {
  const [activeTab, setActiveTab] = useState<FontCategory>('heading');
  const typography = useDeckStore((s) => s.typography);
  const setTypography = useDeckStore((s) => s.setTypography);
  const colors = useDeckStore((s) => s.colors);
  const projectName = useDeckStore((s) => s.projectName);
  const purpose = useDeckStore((s) => s.purpose);
  const vibe = useDeckStore((s) => s.vibe);
  const radius = useDeckStore((s) => s.radius);

  // Dynamically load selected + visible category Google Fonts
  useEffect(() => {
    const namesToLoad = [
      typography.heading,
      typography.body,
      typography.mono,
      ...ALL_FONTS.map((f) => f.name),
    ];
    const href = buildGoogleFontsHref(namesToLoad);
    const id = 'dezindek-dynamic-fonts';
    let link = document.getElementById(id) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    } else if (link.crossOrigin !== 'anonymous') {
      link.crossOrigin = 'anonymous';
    }
    if (link.href !== href) {
      link.href = href;
    }
  }, [typography.heading, typography.body, typography.mono]);

  const currentTab = TABS.find((t) => t.key === activeTab) ?? TABS[0];
  const onNeutral = pickReadableText(colors.neutral);
  const onPrimary = pickReadableText(colors.primary);
  const onSecondary = pickReadableText(colors.secondary);
  const onAccent = pickReadableText(colors.accent);
  const mutedOnNeutral = hexToRgba(onNeutral, 0.72);
  const borderOnNeutral = hexToRgba(onNeutral, 0.14);
  const surfaceOnNeutral = hexToRgba(onNeutral, 0.06);
  const radCss = getRadiusSpec(radius).cssValue;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-28 space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] mb-2">
          Step 03 of 05 · Typography Pairing
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
          Pair your voice across three type roles.
        </h1>
      </div>

      {/* 2-Column Split on Desktop, Stacked on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Font Selector (7 cols) */}
        <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
          {/* Category Tabs */}
          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#27272A] bg-[#121215] p-1.5">
            {TABS.map((tab) => {
              const active = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-xl px-2.5 sm:px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                    active ? 'bg-white text-[#09090B]' : 'text-[#A1A1AA] hover:bg-[#1A1A1F]'
                  }`}
                >
                  <p className="text-[11px] sm:text-xs font-semibold truncate">{tab.label}</p>
                  <p
                    className={`mt-0.5 font-mono text-[10px] truncate ${
                      active ? 'text-[#09090B]/70' : 'text-[#71717A]'
                    }`}
                  >
                    {typography[tab.key]}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#71717A] px-1">{currentTab.desc}</p>

          {/* Font Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentTab.options.map((font) => {
              const isSelected = typography[activeTab] === font.name;
              const familyCss = getFontFamilyCss(font.name, font.category);
              return (
                <button
                  key={font.name}
                  type="button"
                  onClick={() => setTypography(activeTab, font.name)}
                  className={`group relative rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-white bg-[#1A1A1F] ring-1 ring-white/40'
                      : 'border-[#27272A] bg-[#121215] hover:border-white/30 hover:bg-[#1A1A1F]/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                        {font.styleTag}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#09090B]">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <p
                    className="mt-3 text-2xl leading-tight text-[#F4F4F5] truncate"
                    style={{ fontFamily: familyCss }}
                  >
                    {font.category === 'mono' ? 'Aa 0123 #HEX' : 'Aa Bb Gg'}
                  </p>

                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F4F4F5] truncate">{font.name}</span>
                    <span className="font-mono text-[10px] text-[#71717A] shrink-0">
                      {font.sampleWeights}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#A1A1AA] line-clamp-2">{font.pairingNote}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Live Preview Card (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 order-1 lg:order-2 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
              <Sparkles className="h-3.5 w-3.5" />
              Live Pairing Preview
            </span>
            <span className="font-mono text-[10px] text-[#71717A]">{colors.name}</span>
          </div>

          <div
            className="rounded-2xl border p-6 sm:p-7 transition-colors duration-300 shadow-2xl"
            style={{
              backgroundColor: colors.neutral,
              borderColor: borderOnNeutral,
              color: onNeutral,
            }}
          >
            {/* Top label row */}
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: colors.accent,
                  color: onAccent,
                  borderRadius: radCss,
                  fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                }}
              >
                {purpose || 'Digital Product'}
              </span>
              <span
                className="text-[11px] uppercase tracking-wider"
                style={{
                  color: mutedOnNeutral,
                  fontFamily: getFontFamilyCss(typography.mono, 'mono'),
                }}
              >
                v1.0 · {colors.primary}
              </span>
            </div>

            {/* Display Heading */}
            <h2
              className="mt-5 text-3xl sm:text-4xl font-bold leading-[1.08] tracking-[-0.025em]"
              style={{
                fontFamily: getFontFamilyCss(typography.heading, 'heading'),
                color: onNeutral,
              }}
            >
              {projectName || 'NovaPay'} builds the future faster.
            </h2>

            {/* Body copy */}
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{
                fontFamily: getFontFamilyCss(typography.body, 'body'),
                color: mutedOnNeutral,
              }}
            >
              {vibe || 'High-contrast hierarchy paired with purposeful color accents and crisp typography.'}
            </p>

            {/* Sample UI Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center px-4 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: colors.primary,
                  color: onPrimary,
                  borderRadius: radCss,
                  fontFamily: getFontFamilyCss(typography.body, 'body'),
                }}
              >
                Primary Action
              </span>
              <span
                className="inline-flex items-center px-4 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: colors.secondary,
                  color: onSecondary,
                  borderRadius: radCss,
                  fontFamily: getFontFamilyCss(typography.body, 'body'),
                }}
              >
                Secondary
              </span>
            </div>

            {/* Mono Spec Footer */}
            <div
              className="mt-6 grid grid-cols-3 gap-2 border-t pt-4"
              style={{ borderColor: borderOnNeutral }}
            >
              {[
                { role: 'HEADING', val: typography.heading },
                { role: 'BODY', val: typography.body },
                { role: 'MONO', val: typography.mono },
              ].map((item) => (
                <div
                  key={item.role}
                  className="rounded-lg p-2"
                  style={{ backgroundColor: surfaceOnNeutral }}
                >
                  <p
                    className="text-[9px] uppercase tracking-wider opacity-65"
                    style={{ fontFamily: getFontFamilyCss(typography.mono, 'mono') }}
                  >
                    {item.role}
                  </p>
                  <p
                    className="mt-0.5 text-[11px] font-medium truncate"
                    style={{ fontFamily: getFontFamilyCss(typography.mono, 'mono') }}
                  >
                    {item.val}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
