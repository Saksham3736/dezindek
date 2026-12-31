'use client';

import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useDeckStore } from '@/store/useDeckStore';

interface BottomActionBarProps {
  onGenerate?: () => void;
}

export function BottomActionBar({ onGenerate }: BottomActionBarProps) {
  const currentStep = useDeckStore((s) => s.currentStep);
  const colors = useDeckStore((s) => s.colors);
  const typography = useDeckStore((s) => s.typography);
  const prevStep = useDeckStore((s) => s.prevStep);
  const nextStep = useDeckStore((s) => s.nextStep);
  const setStep = useDeckStore((s) => s.setStep);

  const dots = [
    { label: 'Primary', hex: colors.primary },
    { label: 'Secondary', hex: colors.secondary },
    { label: 'Accent', hex: colors.accent },
    { label: 'Neutral', hex: colors.neutral },
  ];

  const handlePrimaryClick = () => {
    if (currentStep === 4) {
      setStep(5);
      onGenerate?.();
    } else if (currentStep < 5) {
      nextStep();
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#27272A] bg-[#09090B]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Live Token Summary */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-label="Active palette swatches">
            {dots.map((d) => (
              <span
                key={d.label}
                title={`${d.label}: ${d.hex}`}
                className="h-4 w-4 rounded-full border border-white/25 transition-colors duration-300 shadow-sm"
                style={{ backgroundColor: d.hex }}
              />
            ))}
          </div>
          <div className="hidden sm:flex items-center gap-2 min-w-0">
            <span className="h-3.5 w-px bg-[#27272A]" aria-hidden="true" />
            <span className="text-xs text-[#A1A1AA] truncate">
              {colors.name}
            </span>
            <span className="hidden lg:inline text-[#71717A]">·</span>
            <span className="hidden lg:inline font-mono text-[11px] text-[#71717A] truncate">
              {typography.heading}
            </span>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#121215] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#F4F4F5] transition-colors hover:bg-[#1A1A1F] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#09090B] transition-all hover:bg-zinc-200 active:scale-[0.98] cursor-pointer"
            >
              {currentStep === 4 ? (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Generate Deck</span>
                </>
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onGenerate?.()}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#09090B] transition-all hover:bg-zinc-200 active:scale-[0.98] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Regenerate</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
