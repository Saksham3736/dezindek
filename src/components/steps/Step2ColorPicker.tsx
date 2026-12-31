'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { CURATED_PALETTES, PALETTE_MOODS } from '@/data/palettes';
import { useDeckStore } from '@/store/useDeckStore';
import { normalizeHex } from '@/lib/contrast';
import { PaletteCard } from '@/components/shared/PaletteCard';
import { ContrastBadge } from '@/components/shared/ContrastBadge';
import type { ColorPalette, PaletteMood } from '@/types/deck';

type SlotKey = 'primary' | 'secondary' | 'accent' | 'neutral';

const SLOT_META: { key: SlotKey; label: string; weight: string }[] = [
  { key: 'primary', label: 'Primary', weight: '40%' },
  { key: 'secondary', label: 'Secondary', weight: '25%' },
  { key: 'accent', label: 'Accent', weight: '15%' },
  { key: 'neutral', label: 'Neutral', weight: '20%' },
];

interface MoodCarouselRowProps {
  mood: PaletteMood;
  label: string;
  tagline: string;
  palettes: ColorPalette[];
  selectedId: string;
  onSelect: (p: ColorPalette) => void;
}

function MoodCarouselRow({
  mood,
  label,
  tagline,
  palettes,
  selectedId,
  onSelect,
}: MoodCarouselRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'right' ? 320 : -320,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div>
          <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#F4F4F5]">
            {label}
          </h2>
          <p className="text-xs text-[#71717A]">{tagline}</p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
          {palettes.length} palettes · {mood}
        </span>
      </div>

      <div className="group relative">
        {/* Left Arrow (desktop hover) */}
        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          aria-label={`Scroll ${label} left`}
          className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-[#27272A] bg-[#09090B]/90 text-white shadow-xl backdrop-blur-md opacity-0 group-hover:opacity-100 hover:bg-[#1A1A1F] transition-all cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Horizontal Snap Carousel */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 sm:px-6 lg:px-8 py-2"
        >
          {palettes.map((palette) => (
            <PaletteCard
              key={palette.id}
              palette={palette}
              isSelected={selectedId === palette.id}
              onSelect={onSelect}
            />
          ))}
        </div>

        {/* Right Arrow (desktop hover) */}
        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          aria-label={`Scroll ${label} right`}
          className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-[#27272A] bg-[#09090B]/90 text-white shadow-xl backdrop-blur-md opacity-0 group-hover:opacity-100 hover:bg-[#1A1A1F] transition-all cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export function Step2ColorPicker() {
  const colors = useDeckStore((s) => s.colors);
  const selectPalette = useDeckStore((s) => s.selectPalette);
  const updateColorSlot = useDeckStore((s) => s.updateColorSlot);
  const shufflePalette = useDeckStore((s) => s.shufflePalette);

  const handleHexChange = (slot: SlotKey, raw: string) => {
    const cleaned = raw.startsWith('#') ? raw : `#${raw}`;
    if (/^#[0-9A-Fa-f]{0,6}$/.test(cleaned)) {
      updateColorSlot(slot, cleaned);
    }
  };

  const handleHexBlur = (slot: SlotKey, raw: string) => {
    updateColorSlot(slot, normalizeHex(raw, colors[slot]));
  };

  return (
    <section className="pt-8 sm:pt-10 pb-28 space-y-8">
      {/* Header + Inline Editor */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] mb-2">
              Step 02 of 05 · 4-Color Palette
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
              Pick a palette or fine-tune every hex.
            </h1>
          </div>

          <button
            type="button"
            onClick={shufflePalette}
            className="inline-flex shrink-0 self-start sm:self-auto items-center gap-2 rounded-full border border-[#27272A] bg-[#121215] px-4 py-2 text-xs font-medium text-[#F4F4F5] hover:bg-[#1A1A1F] hover:border-white/30 transition-colors cursor-pointer"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Shuffle Palette
          </button>
        </div>

        {/* Active 4-Color Inline Hex Editor */}
        <div className="rounded-2xl border border-[#27272A] bg-[#121215] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#71717A]">Active Selection</p>
              <p className="font-display text-base font-bold text-[#F4F4F5]">{colors.name}</p>
            </div>
            <ContrastBadge primary={colors.primary} neutral={colors.neutral} compact />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SLOT_META.map((slot) => (
              <div
                key={slot.key}
                className="flex items-center gap-3 rounded-xl border border-[#27272A] bg-[#09090B] p-2.5"
              >
                <label className="relative h-10 w-10 shrink-0 rounded-lg border border-white/20 overflow-hidden cursor-pointer shadow-sm">
                  <span
                    className="block h-full w-full"
                    style={{ backgroundColor: colors[slot.key] }}
                  />
                  <input
                    type="color"
                    aria-label={`Pick ${slot.label} color`}
                    value={normalizeHex(colors[slot.key], '#09090B')}
                    onChange={(e) => updateColorSlot(slot.key, e.target.value)}
                    className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                  />
                </label>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#A1A1AA]">{slot.label}</span>
                    <span className="font-mono text-[10px] text-[#71717A]">{slot.weight}</span>
                  </div>
                  <input
                    type="text"
                    aria-label={`${slot.label} hex code`}
                    value={colors[slot.key]}
                    onChange={(e) => handleHexChange(slot.key, e.target.value)}
                    onBlur={(e) => handleHexBlur(slot.key, e.target.value)}
                    maxLength={7}
                    className="mt-0.5 w-full bg-transparent font-mono text-sm uppercase text-[#F4F4F5] focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Netflix-style Stacked Mood Carousels */}
      <div className="space-y-8">
        {PALETTE_MOODS.map((group) => (
          <MoodCarouselRow
            key={group.mood}
            mood={group.mood}
            label={group.label}
            tagline={group.tagline}
            palettes={CURATED_PALETTES.filter((p) => p.mood === group.mood)}
            selectedId={colors.id}
            onSelect={selectPalette}
          />
        ))}
      </div>
    </section>
  );
}
