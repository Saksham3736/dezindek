'use client';

import dynamic from 'next/dynamic';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useDeckStore } from '@/store/useDeckStore';
import { PURPOSE_PRESETS } from '@/data/styles';

const AmbientPrismCanvas = dynamic(
  () => import('@/components/three/AmbientPrismCanvas').then((m) => m.AmbientPrismCanvas),
  { ssr: false },
);

export function Step1Purpose() {
  const projectName = useDeckStore((s) => s.projectName);
  const purpose = useDeckStore((s) => s.purpose);
  const audience = useDeckStore((s) => s.audience);
  const vibe = useDeckStore((s) => s.vibe);
  const colors = useDeckStore((s) => s.colors);
  const setProjectField = useDeckStore((s) => s.setProjectField);
  const nextStep = useDeckStore((s) => s.nextStep);

  return (
    <section className="relative min-h-[calc(100vh-8.5rem)] w-full overflow-hidden">
      {/* Ambient 3D Prism Canvas responding to active palette + cursor */}
      <AmbientPrismCanvas
        primary={colors.primary}
        secondary={colors.secondary}
        accent={colors.accent}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-28">
        {/* Hero Header */}
        <div className="mb-8 sm:mb-10 text-center sm:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#121215]/90 px-3 py-1 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-white" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Step 01 of 05 · Context &amp; Brief
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F4F4F5] leading-[1.08]">
            Define the vibe behind your design deck.
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Tell DEZINDEK what you are building. Next, pick a curated 4-color palette, tune your
            typography, shape your 3D token specs, and export an AI infographic + production code.
          </p>
        </div>

        {/* Input Card */}
        <div className="rounded-2xl border border-[#27272A] bg-[#121215]/88 p-5 sm:p-8 backdrop-blur-xl shadow-2xl shadow-black/40">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {/* Project Name */}
            <div className="space-y-2">
              <label
                htmlFor="project-name"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
              >
                Project Name
              </label>
              <input
                id="project-name"
                type="text"
                maxLength={40}
                value={projectName}
                onChange={(e) => setProjectField('projectName', e.target.value)}
                placeholder="e.g. NovaPay"
                className="w-full rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-white/50 focus:outline-none transition-colors"
              />
            </div>

            {/* Target Audience */}
            <div className="space-y-2">
              <label
                htmlFor="target-audience"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
              >
                Target Audience
              </label>
              <input
                id="target-audience"
                type="text"
                maxLength={80}
                value={audience}
                onChange={(e) => setProjectField('audience', e.target.value)}
                placeholder="e.g. Freelancers & Gen Z"
                className="w-full rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-white/50 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Industry / Purpose */}
          <div className="mt-6 space-y-2.5">
            <label
              htmlFor="project-purpose"
              className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
            >
              Industry / Purpose
            </label>
            <input
              id="project-purpose"
              type="text"
              maxLength={60}
              value={purpose}
              onChange={(e) => setProjectField('purpose', e.target.value)}
              placeholder="e.g. Fintech Mobile App"
              className="w-full rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-white/50 focus:outline-none transition-colors"
            />
            <div className="flex flex-wrap gap-2 pt-1">
              {PURPOSE_PRESETS.map((preset) => {
                const active = purpose === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setProjectField('purpose', preset)}
                    className={`rounded-full border px-3 py-1 text-xs transition-all cursor-pointer ${
                      active
                        ? 'border-white bg-white text-[#09090B] font-medium'
                        : 'border-[#27272A] bg-[#1A1A1F]/70 text-[#A1A1AA] hover:border-white/30 hover:text-[#F4F4F5]'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1-Sentence Vibe */}
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="project-vibe"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
              >
                One-Sentence Vibe
              </label>
              <span className="font-mono text-[10px] text-[#71717A]">{vibe.length}/140</span>
            </div>
            <textarea
              id="project-vibe"
              rows={2}
              maxLength={140}
              value={vibe}
              onChange={(e) => setProjectField('vibe', e.target.value)}
              placeholder="Describe the tone in one punchy sentence..."
              className="w-full resize-none rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-white/50 focus:outline-none transition-colors"
            />
          </div>

          {/* Inline quick CTA */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#27272A] pt-5">
            <div className="flex items-center gap-2 text-xs text-[#71717A]">
              <span
                className="h-2.5 w-2.5 rounded-full transition-colors duration-500"
                style={{ backgroundColor: colors.primary }}
              />
              <span>3D ambient prisms tint live to your active palette</span>
            </div>
            <button
              type="button"
              onClick={nextStep}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-zinc-200 transition-all cursor-pointer"
            >
              <span>Choose 4-Color Palette</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
