'use client';

import dynamic from 'next/dynamic';
import { Check, Layers } from 'lucide-react';
import {
  RADIUS_OPTIONS,
  SHADOW_OPTIONS,
  VISUAL_STYLES,
  getRadiusSpec,
  getShadowSpec,
} from '@/data/styles';
import { useDeckStore } from '@/store/useDeckStore';
import { hexToRgba } from '@/lib/contrast';

const Deck3DPreview = dynamic(
  () => import('@/components/three/Deck3DPreview').then((m) => m.Deck3DPreview),
  { ssr: false },
);

function StyleMiniPreview({
  id,
  primary,
  secondary,
  accent,
}: {
  id: string;
  primary: string;
  secondary: string;
  accent: string;
}) {
  switch (id) {
    case 'minimalist-flat':
      return (
        <div className="h-16 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2.5 flex items-center justify-between">
          <div className="space-y-1.5">
            <div className="h-2 w-16 rounded-full bg-zinc-200" />
            <div className="h-1.5 w-10 rounded-full bg-zinc-600" />
          </div>
          <div className="h-6 w-12 rounded border border-zinc-600" style={{ backgroundColor: primary }} />
        </div>
      );
    case 'glassmorphism':
      return (
        <div
          className="relative h-16 w-full overflow-hidden rounded-lg p-2.5 flex items-center justify-between"
          style={{
            background: `linear-gradient(135deg, ${hexToRgba(primary, 0.45)}, ${hexToRgba(secondary, 0.4)})`,
          }}
        >
          <div className="absolute -right-2 -top-2 h-10 w-10 rounded-full blur-md" style={{ backgroundColor: accent }} />
          <div className="relative h-11 w-full rounded-md border border-white/25 bg-white/15 backdrop-blur-md px-2.5 flex items-center justify-between">
            <div className="h-1.5 w-14 rounded-full bg-white/80" />
            <div className="h-4 w-4 rounded-full border border-white/40 bg-white/25" />
          </div>
        </div>
      );
    case 'neo-brutalism':
      return (
        <div className="h-16 w-full rounded-none border-2 border-white bg-[#18181B] p-2.5 flex items-center justify-between">
          <div
            className="h-9 w-24 border-2 border-black px-2 flex items-center"
            style={{ backgroundColor: accent, boxShadow: '4px 4px 0px #000000' }}
          >
            <div className="h-2 w-12 bg-black" />
          </div>
          <div
            className="h-7 w-7 border-2 border-black"
            style={{ backgroundColor: primary, boxShadow: '3px 3px 0px #000000' }}
          />
        </div>
      );
    case 'soft-clay':
      return (
        <div className="h-16 w-full rounded-xl bg-[#18181D] p-2.5 flex items-center justify-between">
          <div
            className="h-10 w-full rounded-2xl px-3 flex items-center justify-between"
            style={{
              backgroundColor: primary,
              boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -4px 6px rgba(0,0,0,0.28), 0 8px 16px rgba(0,0,0,0.45)',
            }}
          >
            <div className="h-2 w-16 rounded-full bg-white/80" />
            <div className="h-5 w-5 rounded-full bg-white/30" />
          </div>
        </div>
      );
    case 'editorial-grid':
      return (
        <div className="h-16 w-full rounded-sm border border-zinc-700 bg-zinc-950 grid grid-cols-3 divide-x divide-zinc-800 overflow-hidden">
          <div className="col-span-2 p-2 flex flex-col justify-between">
            <div className="h-1 w-8 bg-zinc-500" />
            <div className="h-2.5 w-20 bg-zinc-100" />
          </div>
          <div className="p-2 flex flex-col justify-end" style={{ backgroundColor: hexToRgba(secondary, 0.25) }}>
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>
      );
    case 'dark-cyber':
    default:
      return (
        <div
          className="h-16 w-full rounded-lg border bg-[#07070A] p-2.5 flex items-center justify-between"
          style={{ borderColor: hexToRgba(primary, 0.6), boxShadow: `0 0 18px ${hexToRgba(primary, 0.22)}` }}
        >
          <div className="space-y-1.5">
            <div className="h-1.5 w-14 rounded-full" style={{ backgroundColor: primary }} />
            <div className="h-1.5 w-9 rounded-full" style={{ backgroundColor: secondary }} />
          </div>
          <div
            className="h-6 px-2 rounded border font-mono text-[9px] flex items-center"
            style={{ borderColor: accent, color: accent }}
          >
            SYS:ON
          </div>
        </div>
      );
  }
}

export function Step4StyleSpecs() {
  const colors = useDeckStore((s) => s.colors);
  const styles = useDeckStore((s) => s.styles);
  const radius = useDeckStore((s) => s.radius);
  const shadow = useDeckStore((s) => s.shadow);
  const toggleStyle = useDeckStore((s) => s.toggleStyle);
  const setRadius = useDeckStore((s) => s.setRadius);
  const setShadow = useDeckStore((s) => s.setShadow);

  const radiusSpec = getRadiusSpec(radius);
  const shadowSpec = getShadowSpec(shadow);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-28 space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] mb-2">
          Step 04 of 05 · Visual Style &amp; UI Specs
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
          Shape your aesthetic and elevation depth.
        </h1>
        <p className="mt-1.5 text-sm text-[#A1A1AA]">
          Select 1–2 visual styles below, then adjust border radius and shadow depth. Drag the 3D
          token deck to inspect your layers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 2x3 Style Grid + Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {VISUAL_STYLES.map((style) => {
              const isSelected = styles.includes(style.name);
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => toggleStyle(style.name)}
                  aria-pressed={isSelected}
                  className={`group relative rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-white bg-[#1A1A1F] ring-1 ring-white/40'
                      : 'border-[#27272A] bg-[#121215] hover:border-white/30'
                  }`}
                >
                  <StyleMiniPreview
                    id={style.id}
                    primary={colors.primary}
                    secondary={colors.secondary}
                    accent={colors.accent}
                  />

                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <h2 className="font-display text-sm font-bold text-[#F4F4F5]">{style.name}</h2>
                    {isSelected && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#09090B]">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{style.tagline}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {style.traits.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-[#71717A]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Segmented Controls Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Border Radius */}
            <div className="rounded-2xl border border-[#27272A] bg-[#121215] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                  Border Radius
                </span>
                <span className="font-mono text-[11px] text-[#F4F4F5]">{radiusSpec.px}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-[#27272A] bg-[#09090B] p-1">
                {RADIUS_OPTIONS.map((opt) => {
                  const active = radius === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setRadius(opt.value)}
                      className={`rounded-lg py-2 text-[11px] font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-white text-[#09090B]'
                          : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Shadow Depth */}
            <div className="rounded-2xl border border-[#27272A] bg-[#121215] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                  Shadow Depth
                </span>
                <span className="font-mono text-[11px] text-[#F4F4F5]">{shadowSpec.label}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#27272A] bg-[#09090B] p-1">
                {SHADOW_OPTIONS.map((opt) => {
                  const active = shadow === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setShadow(opt.value)}
                      className={`rounded-lg py-2 text-[11px] font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-white text-[#09090B]'
                          : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive 3D Token Deck Preview (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
          <div className="rounded-2xl border border-[#27272A] bg-[#121215] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#27272A] px-4 py-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                <Layers className="h-3.5 w-3.5" />
                3D Token Deck
              </span>
              <span className="font-mono text-[10px] text-[#71717A]">Drag to rotate</span>
            </div>

            <div className="relative h-[300px] sm:h-[340px] w-full bg-[#09090B] bg-shell-grid">
              <Deck3DPreview
                primary={colors.primary}
                secondary={colors.secondary}
                accent={colors.accent}
                neutral={colors.neutral}
                radius={radius}
                shadow={shadow}
              />
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#27272A] border-t border-[#27272A] bg-[#0E0E11] text-center">
              <div className="px-3 py-2.5">
                <p className="font-mono text-[9px] uppercase text-[#71717A]">Styles</p>
                <p className="mt-0.5 text-[11px] font-medium text-[#F4F4F5] truncate">
                  {styles.length} selected
                </p>
              </div>
              <div className="px-3 py-2.5">
                <p className="font-mono text-[9px] uppercase text-[#71717A]">Radius</p>
                <p className="mt-0.5 font-mono text-[11px] font-medium text-[#F4F4F5]">
                  {radiusSpec.label} ({radiusSpec.px})
                </p>
              </div>
              <div className="px-3 py-2.5">
                <p className="font-mono text-[9px] uppercase text-[#71717A]">Elevation</p>
                <p className="mt-0.5 font-mono text-[11px] font-medium text-[#F4F4F5]">
                  {shadowSpec.label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
