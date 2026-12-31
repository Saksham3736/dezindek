'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const WELCOME_MESSAGES = [
  'Assembling color, type & depth...',
  'Welcome to DEZINDEK.',
  'Entering your design studio.',
];

interface WelcomeSplashProps {
  onRevealStart?: () => void;
}

export function WelcomeSplash({ onRevealStart }: WelcomeSplashProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [transforming, setTransforming] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onRevealStart?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setPhaseIdx(1), 720);
    const t2 = window.setTimeout(() => setPhaseIdx(2), 1650);
    const t3 = window.setTimeout(() => {
      setTransforming(true);
      onRevealStart?.();
    }, 2150);
    const t4 = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = prevOverflow;
    }, 2900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion, onRevealStart]);

  const handleSkip = () => {
    setTransforming(true);
    onRevealStart?.();
    document.body.style.overflow = '';
    window.setTimeout(() => setVisible(false), 380);
  };

  const activeMessage = WELCOME_MESSAGES[phaseIdx];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-splash"
          initial={{ opacity: 1, scale: 1, borderRadius: '0px' }}
          animate={
            transforming
              ? {
                  opacity: 0,
                  scale: 1.08,
                  y: '-100%',
                  borderBottomLeftRadius: '48px',
                  borderBottomRightRadius: '48px',
                }
              : { opacity: 1, scale: 1, y: '0%', borderRadius: '0px' }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#09090B] bg-shell-grid px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to DEZINDEK"
        >
          {/* Ambient radial glow morphing gently */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0.25 }}
            animate={{ scale: transforming ? 2.2 : 1.15, opacity: transforming ? 0.65 : 0.45 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.45)_0%,rgba(6,182,212,0.22)_45%,rgba(9,9,11,0)_72%)] blur-2xl"
            aria-hidden="true"
          />

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-5 top-5 z-20 rounded-full border border-[#27272A] bg-[#121215]/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA] hover:border-white/40 hover:text-white transition-colors cursor-pointer"
          >
            Skip
          </button>

          {/* Center Animated Swatch Mark & Wordmark */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.82, rotate: -8, opacity: 0 }}
              animate={{ scale: transforming ? 1.25 : 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#121215] shadow-2xl shadow-indigo-500/20"
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" aria-hidden="true">
                <motion.rect
                  x="2"
                  y="3"
                  width="8"
                  height="18"
                  rx="2"
                  fill="#F4F4F5"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                />
                <motion.rect
                  x="12"
                  y="3"
                  width="10"
                  height="8"
                  rx="2"
                  fill="#6366F1"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.22 }}
                />
                <motion.rect
                  x="12"
                  y="13"
                  width="4.5"
                  height="8"
                  rx="1.5"
                  fill="#06B6D4"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.35, delay: 0.35 }}
                />
                <motion.rect
                  x="18"
                  y="13"
                  width="4"
                  height="8"
                  rx="1.5"
                  fill="#F59E0B"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.35, delay: 0.46 }}
                />
              </svg>
            </motion.div>

            {/* Welcome Headline */}
            <div className="min-h-[3.5rem] sm:min-h-[4.25rem] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={activeMessage}
                  initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  className="font-display text-2xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]"
                >
                  {activeMessage}
                </motion.h1>
              </AnimatePresence>
            </div>

            {/* Sleek Sweeping Progress Beam */}
            <div className="mt-8 h-[2px] w-56 sm:w-72 overflow-hidden rounded-full bg-[#27272A]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-[#6366F1] via-[#06B6D4] to-[#FFFFFF]"
              />
            </div>

            {/* 4-Color Pulse Dots */}
            <div className="mt-5 flex items-center gap-2">
              {['#6366F1', '#06B6D4', '#F59E0B', '#F4F4F5'].map((hex, i) => (
                <motion.span
                  key={hex}
                  initial={{ opacity: 0.2, scale: 0.7 }}
                  animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
                  transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.14 }}
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
