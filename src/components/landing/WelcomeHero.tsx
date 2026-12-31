'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { OrbitCardCarousel } from '@/components/landing/OrbitCardCarousel';
import { smoothScrollTo } from '@/components/landing/LandingNav';

interface WelcomeHeroProps {
  ready?: boolean;
}

export function WelcomeHero({ ready = true }: WelcomeHeroProps) {
  const handleExploreClick = () => {
    const el = document.getElementById('transform');
    if (el) {
      smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - 64);
    }
  };

  return (
    <section
      id="welcome"
      className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between overflow-x-clip border-b border-[#27272A]/80 bg-[#09090B] bg-shell-grid px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16"
    >
      {/* Subtle ambient background glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(99,102,241,0.12)_0%,rgba(6,182,212,0.06)_35%,rgba(9,9,11,0)_72%)]"
        aria-hidden="true"
      />

      {/* Main 2-Column Split Grid on Desktop; Stacked Visual-Above-Text on Mobile/Tablet */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
        {/* Copy & Actions (Left on Desktop, Below Carousel on Mobile/Tablet) */}
        <div className="order-2 lg:order-1 lg:col-span-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121215]/90 px-3.5 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-white" />
            <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#E4E4E7]">
              Welcome to DEZINDEK · AI Design Studio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
            className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-[-0.04em] text-[#F4F4F5] leading-[1.06]"
          >
            From raw vibe to{' '}
            <span className="bg-gradient-to-r from-[#FFFFFF] via-[#A5B4FC] to-[#22D3EE] bg-clip-text text-transparent">
              shippable design deck.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
            className="mx-auto lg:mx-0 mt-5 max-w-xl text-sm sm:text-base text-[#A1A1AA] leading-relaxed"
          >
            Stop guessing colors, fonts, and shadows in scattered tabs. Watch your palette,
            typography, and depth tokens snap into a cohesive design deck with copy-pasteable CSS
            &amp; Tailwind code in five guided steps.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, delay: 0.32, ease: 'easeOut' }}
            className="mt-8 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3"
          >
            <button
              type="button"
              onClick={handleExploreClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-zinc-200 transition-all active:scale-[0.98] cursor-pointer shadow-xl shadow-white/10"
            >
              <span>Watch Transformation</span>
              <ArrowDown className="h-4 w-4" />
            </button>

            <Link
              href="/studio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#121215]/90 px-6 py-3 text-sm font-medium text-[#F4F4F5] hover:border-white/50 hover:bg-[#1A1A1F] transition-all"
            >
              <span>Launch 5-Step Studio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Compact Capability Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#A1A1AA]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#8EF9FC]" /> 25 Palettes
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#8EFCA0]" /> Google Fonts
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FC8EEF]" /> 3D Token Deck
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FCD08E]" /> Gemini + Export
            </span>
          </motion.div>
        </div>

        {/* Dedicated 3D Orbiting Carousel Stage (Right on Desktop, Top on Mobile/Tablet) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 lg:col-span-6 flex items-center justify-center"
        >
          <div className="relative h-[230px] sm:h-[320px] lg:h-[420px] w-full max-w-[600px] rounded-3xl border border-[#27272A]/80 bg-[#0D0D11]/70 overflow-hidden shadow-2xl shadow-black/50">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(142,249,252,0.08)_0%,rgba(204,142,252,0.05)_45%,rgba(9,9,11,0)_75%)]"
              aria-hidden="true"
            />
            <OrbitCardCarousel />
          </div>
        </motion.div>
      </div>

      {/* Scroll Hint in Normal Document Flow (never overlaps capability strip) */}
      <div className="relative z-10 mt-8 sm:mt-10 flex justify-center">
        <motion.button
          type="button"
          onClick={handleExploreClick}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1, y: [0, 5, 0] } : { opacity: 0 }}
          transition={{
            opacity: { delay: 0.5, duration: 0.4 },
            y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
          }}
          aria-label="Scroll to transformation sequence"
          className="flex flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[#71717A] hover:text-[#F4F4F5] transition-colors cursor-pointer"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.button>
      </div>
    </section>
  );
}
