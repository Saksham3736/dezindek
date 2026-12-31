'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';

const AmbientPrismCanvas = dynamic(
  () => import('@/components/three/AmbientPrismCanvas').then((m) => m.AmbientPrismCanvas),
  { ssr: false },
);

export function WelcomeHero() {
  const handleExploreClick = () => {
    const el = document.getElementById('transform');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="welcome"
      className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden border-b border-[#27272A]/80 bg-[#09090B] bg-shell-grid px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      {/* Live 3D Ambient Prism Layer */}
      <AmbientPrismCanvas primary="#6366F1" secondary="#06B6D4" accent="#F59E0B" />

      {/* Subtle vignette to anchor foreground typography */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,9,11,0.2)_0%,rgba(9,9,11,0.88)_78%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#121215]/90 px-3.5 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-white" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Welcome to DEZINDEK · AI Design System Studio
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] text-[#F4F4F5] leading-[1.03]"
        >
          From raw vibe to{' '}
          <span className="bg-gradient-to-r from-[#FFFFFF] via-[#A5B4FC] to-[#22D3EE] bg-clip-text text-transparent">
            shippable design deck.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
          className="mx-auto mt-6 max-w-2xl text-sm sm:text-lg text-[#A1A1AA] leading-relaxed"
        >
          Stop guessing colors, fonts, and shadows in scattered tabs. Watch scattered tokens snap
          into a cohesive design system poster, live WCAG report, and copy-pasteable CSS &amp;
          Tailwind code in five guided steps.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={handleExploreClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#09090B] hover:bg-zinc-200 transition-all active:scale-[0.98] cursor-pointer shadow-xl shadow-white/10"
          >
            <span>Watch Transformation</span>
            <ArrowDown className="h-4 w-4" />
          </button>

          <Link
            href="/studio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#27272A] bg-[#121215]/90 px-7 py-3.5 text-sm font-medium text-[#F4F4F5] hover:border-white/40 hover:bg-[#1A1A1F] backdrop-blur-md transition-all"
          >
            <span>Launch 5-Step Studio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Compact Capability Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]"
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#6366F1]" /> 25 Curated Palettes
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#06B6D4]" /> Dynamic Google Fonts
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" /> Interactive 3D Deck
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Gemini AI + PNG / CSS Export
          </span>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <motion.button
        type="button"
        onClick={handleExploreClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.5, duration: 0.4 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        }}
        aria-label="Scroll to transformation sequence"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#71717A] hover:text-[#F4F4F5] transition-colors cursor-pointer"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.button>
    </section>
  );
}
