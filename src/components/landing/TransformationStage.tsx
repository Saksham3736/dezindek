'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { CheckCircle2, Code2, Sparkles } from 'lucide-react';

export function TransformationStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress: rawProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Velvet-smooth spring interpolation so wheel/trackpad jumps feel effortless
  const scrollYProgress = useSpring(rawProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  // Safe, viewport-aware scatter offsets so tokens never clip on 360px mobile
  // or collide with the heading on short laptops
  const sx = isMobile ? 86 : 195;
  const sy = isMobile ? 86 : 112;

  const t1X = useTransform(scrollYProgress, [0, 0.55, 0.85], [-sx, -18, 0]);
  const t1Y = useTransform(scrollYProgress, [0, 0.55, 0.85], [-sy * 0.72, -14, 0]);
  const t1R = useTransform(scrollYProgress, [0, 0.55], [-12, 0]);

  const t2X = useTransform(scrollYProgress, [0, 0.55, 0.85], [sx, 20, 0]);
  const t2Y = useTransform(scrollYProgress, [0, 0.55, 0.85], [-sy * 0.65, -12, 0]);
  const t2R = useTransform(scrollYProgress, [0, 0.55], [10, 0]);

  const t3X = useTransform(scrollYProgress, [0, 0.55, 0.85], [-sx * 0.92, -14, 0]);
  const t3Y = useTransform(scrollYProgress, [0, 0.55, 0.85], [sy * 0.78, 14, 0]);
  const t3R = useTransform(scrollYProgress, [0, 0.55], [8, 0]);

  const t4X = useTransform(scrollYProgress, [0, 0.55, 0.85], [sx * 0.92, 16, 0]);
  const t4Y = useTransform(scrollYProgress, [0, 0.55, 0.85], [sy * 0.82, 12, 0]);
  const t4R = useTransform(scrollYProgress, [0, 0.55], [-9, 0]);

  const t5Y = useTransform(scrollYProgress, [0, 0.5, 0.8], [-sy * 1.15, -12, 0]);
  const t6Y = useTransform(scrollYProgress, [0, 0.5, 0.8], [sy * 1.18, 12, 0]);

  // Scattered chips fade out right as the structured deck locks in
  const rawOpacity = useTransform(scrollYProgress, [0, 0.35, 0.65], [1, 0.85, 0]);
  const rawScale = useTransform(scrollYProgress, [0, 0.65], [1, 0.78]);

  // Compiled DEZINDEK deck is already hinted subtly so there is never an empty frame
  const deckOpacity = useTransform(scrollYProgress, [0, 0.25, 0.58, 1], [0.12, 0.45, 1, 1]);
  const deckScale = useTransform(scrollYProgress, [0, 0.58, 1], [0.88, 1, 1]);
  const deckY = useTransform(scrollYProgress, [0, 0.58], [24, 0]);

  // Header & progress transitions
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['8%', '100%']);
  const chaosLabelOpacity = useTransform(scrollYProgress, [0, 0.35, 0.5], [1, 0.6, 0.3]);
  const lockedLabelOpacity = useTransform(scrollYProgress, [0.45, 0.68, 1], [0.3, 0.9, 1]);

  if (prefersReducedMotion) {
    return (
      <section
        id="transform"
        className="scroll-mt-16 border-b border-[#27272A]/80 bg-[#09090B] px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
            The Transformation
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
            Scattered decisions → One crisp deck.
          </h2>
          <CompiledDeckCard />
        </div>
      </section>
    );
  }

  return (
    <section
      id="transform"
      ref={stageRef}
      className="scroll-mt-16 relative h-[145vh] w-full border-b border-[#27272A]/80 bg-[#09090B]"
    >
      <div className="sticky top-16 z-10 flex h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-x-clip bg-[#09090B] px-4 sm:px-6 lg:px-8 py-6">
        {/* Ambient radial glow */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.12)_0%,rgba(6,182,212,0.05)_34%,rgba(9,9,11,0)_68%)]"
          aria-hidden="true"
        />

        {/* Top Narrative Copy (kept strictly above the animated stage via z-30 & margin) */}
        <div className="relative z-30 mb-6 sm:mb-8 text-center max-w-2xl shrink-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
            Scroll to Transform
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
            Watch chaos lock into a system.
          </h2>
          <div className="mt-3.5 mx-auto flex max-w-xs sm:max-w-md items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
            <motion.span style={{ opacity: chaosLabelOpacity }} className="text-[#A1A1AA]">
              01 Raw Tokens
            </motion.span>
            <div className="mx-3 h-[2px] flex-1 overflow-hidden rounded-full bg-[#27272A]">
              <motion.div
                style={{ width: progressWidth }}
                className="h-full bg-gradient-to-r from-[#6366F1] via-[#06B6D4] to-[#FFFFFF]"
              />
            </div>
            <motion.span style={{ opacity: lockedLabelOpacity }} className="text-white">
              02 DEZINDEK Deck
            </motion.span>
          </div>
        </div>

        {/* Center Stage */}
        <div className="relative flex h-[340px] sm:h-[400px] w-full max-w-3xl items-center justify-center">
          {/* Layer A: Loose Raw Floating Tokens */}
          <motion.div
            style={{ opacity: rawOpacity, scale: rawScale }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <motion.div
              style={{ x: t1X, y: t1Y, rotate: t1R }}
              className="absolute flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#121215]/95 px-2.5 sm:px-3.5 py-2 sm:py-2.5 shadow-2xl"
            >
              <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-md bg-[#6366F1]" />
              <div>
                <p className="font-mono text-[8px] sm:text-[9px] text-[#71717A]">PRIMARY</p>
                <p className="font-mono text-[10.5px] sm:text-xs font-semibold text-[#F4F4F5]">
                  #6366F1
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ x: t2X, y: t2Y, rotate: t2R }}
              className="absolute flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#121215]/95 px-2.5 sm:px-3.5 py-2 sm:py-2.5 shadow-2xl"
            >
              <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-md bg-[#06B6D4]" />
              <div>
                <p className="font-mono text-[8px] sm:text-[9px] text-[#71717A]">SECONDARY</p>
                <p className="font-mono text-[10.5px] sm:text-xs font-semibold text-[#F4F4F5]">
                  #06B6D4
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ x: t3X, y: t3Y, rotate: t3R }}
              className="absolute rounded-xl border border-[#27272A] bg-[#121215]/95 px-3 sm:px-4 py-2 sm:py-2.5 shadow-2xl"
            >
              <p className="font-mono text-[8px] sm:text-[9px] text-[#71717A]">DISPLAY FONT</p>
              <p className="font-display text-xs sm:text-sm font-bold text-[#F4F4F5]">
                Space Grotesk
              </p>
            </motion.div>

            <motion.div
              style={{ x: t4X, y: t4Y, rotate: t4R }}
              className="absolute flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#121215]/95 px-2.5 sm:px-3.5 py-2 sm:py-2.5 shadow-2xl"
            >
              <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-md bg-[#F59E0B]" />
              <div>
                <p className="font-mono text-[8px] sm:text-[9px] text-[#71717A]">ACCENT</p>
                <p className="font-mono text-[10.5px] sm:text-xs font-semibold text-[#F4F4F5]">
                  #F59E0B
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ y: t5Y }}
              className="absolute rounded-full border border-white/20 bg-[#1A1A1F] px-3 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] text-[#E4E4E7] shadow-xl whitespace-nowrap"
            >
              radius: 14px · shadow: soft
            </motion.div>

            <motion.div
              style={{ y: t6Y }}
              className="absolute rounded-lg border border-[#27272A] bg-[#121215] px-3 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] text-[#A1A1AA] shadow-xl whitespace-nowrap"
            >
              Inter · JetBrains Mono · WCAG AA
            </motion.div>
          </motion.div>

          {/* Layer B: Structured Compiled DEZINDEK Deck */}
          <motion.div
            style={{ opacity: deckOpacity, scale: deckScale, y: deckY }}
            className="relative z-10 w-full max-w-2xl"
          >
            <CompiledDeckCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CompiledDeckCard() {
  return (
    <div className="rounded-2xl border border-white/15 bg-[#121215]/95 p-4 sm:p-7 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3.5 sm:pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#09090B]">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-display text-sm sm:text-base font-bold text-[#F4F4F5] leading-none">
              NovaPay Design Deck
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
              Compiled · Dark Cyber + Glassmorphism
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300">
          <CheckCircle2 className="h-3 w-3" />
          READY TO EXPORT
        </span>
      </div>

      {/* Swatch Bar */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { label: 'Primary', hex: '#6366F1', text: '#F4F4F5' },
          { label: 'Secondary', hex: '#06B6D4', text: '#09090B' },
          { label: 'Accent', hex: '#F59E0B', text: '#09090B' },
          { label: 'Neutral', hex: '#09090B', text: '#F4F4F5' },
        ].map((sw) => (
          <div
            key={sw.label}
            className="flex h-14 sm:h-20 flex-col justify-between rounded-xl border border-white/10 p-2.5"
            style={{ backgroundColor: sw.hex, color: sw.text }}
          >
            <span className="font-mono text-[9px] uppercase opacity-75">{sw.label}</span>
            <span className="font-mono text-[10px] sm:text-xs font-semibold">{sw.hex}</span>
          </div>
        ))}
      </div>

      {/* Bottom 2-col Type + Code summary */}
      <div className="mt-3.5 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-3 sm:p-3.5">
          <p className="font-mono text-[9px] uppercase tracking-wider text-[#71717A]">
            Typography Lockup
          </p>
          <p className="mt-1 font-display text-base sm:text-lg font-bold text-[#F4F4F5]">
            Space Grotesk
          </p>
          <p className="text-xs text-[#A1A1AA]">Body: Inter · Mono: JetBrains Mono</p>
        </div>

        <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-3 sm:p-3.5 font-mono text-[10.5px] leading-relaxed text-[#A1A1AA]">
          <div className="flex items-center gap-1.5 text-[#F4F4F5] mb-1">
            <Code2 className="h-3.5 w-3.5" />
            <span>:root tokens generated</span>
          </div>
          <p className="text-[#818CF8]">--primary: #6366F1;</p>
          <p className="text-[#22D3EE]">--radius-brand: 14px;</p>
        </div>
      </div>
    </div>
  );
}
