'use client';

import Link from 'next/link';
import { Shuffle } from 'lucide-react';
import { useDeckStore } from '@/store/useDeckStore';
import type { WizardStep } from '@/types/deck';

const STEPS: { id: WizardStep; num: string; label: string }[] = [
  { id: 1, num: '01', label: 'Purpose' },
  { id: 2, num: '02', label: 'Colors' },
  { id: 3, num: '03', label: 'Fonts' },
  { id: 4, num: '04', label: 'Style' },
  { id: 5, num: '05', label: 'Generate' },
];

export function TopStepper() {
  const currentStep = useDeckStore((s) => s.currentStep);
  const setStep = useDeckStore((s) => s.setStep);
  const randomizeAll = useDeckStore((s) => s.randomizeAll);

  const progressPct = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#09090B]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 focus:outline-none group"
          aria-label="Back to DEZINDEK welcome page"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] group-hover:border-white/30 transition-colors">
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
              <rect x="2" y="3" width="8" height="18" rx="2" fill="#F4F4F5" />
              <rect x="12" y="3" width="10" height="8" rx="2" fill="#6366F1" />
              <rect x="12" y="13" width="4.5" height="8" rx="1.5" fill="#06B6D4" />
              <rect x="18" y="13" width="4" height="8" rx="1.5" fill="#F59E0B" />
            </svg>
          </span>
          <span className="font-display text-base font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
            DEZINDEK
          </span>
        </Link>

        {/* Desktop Labeled Horizontal Stepper */}
        <nav aria-label="Wizard steps" className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {STEPS.map((step, idx) => {
            const isActive = step.id === currentStep;
            const isDone = step.id < currentStep;
            return (
              <div key={step.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => setStep(step.id)}
                  className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#09090B] shadow-sm'
                      : isDone
                        ? 'text-[#F4F4F5] hover:bg-[#1A1A1F]'
                        : 'text-[#71717A] hover:text-[#A1A1AA] hover:bg-[#121215]'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">{step.num}</span>
                  <span>{step.label}</span>
                </button>
                {idx < STEPS.length - 1 && (
                  <span
                    className={`mx-1 h-px w-3 lg:w-5 transition-colors ${
                      step.id < currentStep ? 'bg-white/40' : 'bg-[#27272A]'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </nav>

        {/* Mobile Compact Pills */}
        <nav aria-label="Wizard progress" className="flex md:hidden items-center gap-1">
          {STEPS.map((step) => {
            const isActive = step.id === currentStep;
            const isDone = step.id < currentStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setStep(step.id)}
                aria-label={`Step ${step.id}: ${step.label}`}
                className={`h-7 min-w-[28px] rounded-full px-1.5 font-mono text-[10px] font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-[#09090B]'
                    : isDone
                      ? 'bg-[#1A1A1F] text-[#F4F4F5] border border-white/25'
                      : 'bg-[#121215] text-[#71717A] border border-[#27272A]'
                }`}
              >
                {step.id}
              </button>
            );
          })}
        </nav>

        {/* Right Randomize Button */}
        <button
          type="button"
          onClick={randomizeAll}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#27272A] bg-[#121215] px-3 py-1.5 text-xs font-medium text-[#F4F4F5] hover:bg-[#1A1A1F] hover:border-white/30 transition-colors cursor-pointer"
          title="Fill all steps with a curated combination"
        >
          <Shuffle className="h-3.5 w-3.5 text-[#A1A1AA]" />
          <span className="hidden sm:inline">Randomize</span>
        </button>
      </div>

      {/* Slim mobile progress indicator */}
      <div className="h-[2px] w-full bg-[#121215] md:hidden">
        <div
          className="h-full bg-white transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </header>
  );
}
