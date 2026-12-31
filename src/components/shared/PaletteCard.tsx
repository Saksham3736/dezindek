'use client';

import { Check } from 'lucide-react';
import type { ColorPalette } from '@/types/deck';

interface PaletteCardProps {
  palette: ColorPalette;
  isSelected: boolean;
  onSelect: (palette: ColorPalette) => void;
}

export function PaletteCard({ palette, isSelected, onSelect }: PaletteCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(palette)}
      aria-pressed={isSelected}
      aria-label={`Select ${palette.name} color palette`}
      className={`group relative shrink-0 snap-start w-[264px] sm:w-[280px] h-[148px] rounded-xl overflow-hidden text-left transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white hover:scale-[1.03] ${
        isSelected
          ? 'ring-2 ring-white ring-offset-2 ring-offset-[#09090B] shadow-2xl shadow-black/60'
          : 'border border-[#27272A] hover:border-white/40'
      }`}
    >
      {/* 4-color vertical swatch strip with width hierarchy: 40% / 25% / 15% / 20% */}
      <div className="flex h-full w-full">
        <div
          className="h-full transition-colors duration-300"
          style={{ width: '40%', backgroundColor: palette.primary }}
        />
        <div
          className="h-full transition-colors duration-300"
          style={{ width: '25%', backgroundColor: palette.secondary }}
        />
        <div
          className="h-full transition-colors duration-300"
          style={{ width: '15%', backgroundColor: palette.accent }}
        />
        <div
          className="h-full transition-colors duration-300"
          style={{ width: '20%', backgroundColor: palette.neutral }}
        />
      </div>

      {/* Selected checkmark badge */}
      {isSelected && (
        <span className="absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#09090B] shadow-lg">
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        </span>
      )}

      {/* Subtle bottom metadata overlay revealed on hover or when selected */}
      <div
        className={`absolute inset-x-0 bottom-0 px-3 py-2.5 bg-gradient-to-t from-black/90 via-black/70 to-transparent transition-opacity duration-200 ${
          isSelected ? 'opacity-100' : 'opacity-90 sm:opacity-0 sm:group-hover:opacity-100'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-sm font-semibold text-white truncate">
            {palette.name}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-300 shrink-0">
            {palette.mood}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-2 font-mono text-[10px] uppercase text-zinc-300/90">
          <span>{palette.primary}</span>
          <span>{palette.secondary}</span>
          <span>{palette.accent}</span>
        </div>
      </div>
    </button>
  );
}
