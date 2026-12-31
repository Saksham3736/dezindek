/*
 * Pill radio nav adapted from Uiverse.io by srinivasaiml - https://uiverse.io/srinivasaiml/calm-parrot-39
 * MIT License, Copyright (c) srinivasaiml (Srinivas )
 */

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './PillNavRadio.module.css';

const NAV_ITEMS = [
  { id: 'transform', label: 'Transformation' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'creator', label: 'Creator' },
] as const;

type NavSectionId = (typeof NAV_ITEMS)[number]['id'];

export function smoothScrollTo(targetY: number, onComplete?: () => void) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamped = Math.max(0, targetY);

  if (prefersReduced) {
    window.scrollTo(0, clamped);
    onComplete?.();
    return;
  }

  const startY = window.scrollY;
  const delta = clamped - startY;
  const distance = Math.abs(delta);
  if (distance < 2) {
    onComplete?.();
    return;
  }

  // Comfortable duration scaled gently with scroll distance (650ms - 1050ms)
  const duration = Math.min(1050, Math.max(650, distance * 0.42));
  const startTime = performance.now();

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + delta * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      onComplete?.();
    }
  };

  window.requestAnimationFrame(step);
}

export function LandingNav() {
  const [activeId, setActiveId] = useState<NavSectionId>('transform');
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLLabelElement | null>>({});
  const lockSpyRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);

  const updateIndicator = useCallback((id: NavSectionId) => {
    const labelEl = labelRefs.current[id];
    const containerEl = containerRef.current;
    if (!labelEl || !containerEl) return;

    const padX = 16;
    const width = Math.max(labelEl.offsetWidth - padX * 2, 24);
    const left = labelEl.offsetLeft + padX;
    setIndicator({ left, width, ready: true });
  }, []);

  useEffect(() => {
    updateIndicator(activeId);
    const onResize = () => updateIndicator(activeId);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeId, updateIndicator]);

  // Smoothly track active section as user scrolls
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockSpyRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, []);

  const handleSelect = (id: NavSectionId) => {
    setActiveId(id);
    lockSpyRef.current = true;
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);

    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 64; // fixed navbar height (h-16)
      const targetY = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      smoothScrollTo(targetY, () => {
        lockTimerRef.current = window.setTimeout(() => {
          lockSpyRef.current = false;
        }, 120);
      });
    } else {
      lockSpyRef.current = false;
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-[#27272A]/80 bg-[#09090B]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#welcome"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollTo(0);
          }}
          className="flex items-center gap-2.5 shrink-0 group"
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
        </a>

        {/* Uiverse.io Pill Radio Navigation (desktop) */}
        <nav aria-label="Landing sections" className="hidden md:flex items-center">
          <div
            ref={containerRef}
            className={styles.container}
            role="radiogroup"
            aria-label="Jump to section"
          >
            {NAV_ITEMS.map((item) => {
              const inputId = `nav-pill-${item.id}`;
              return (
                <div key={item.id} className="contents">
                  <input
                    id={inputId}
                    type="radio"
                    name="landing-nav-pill"
                    checked={activeId === item.id}
                    onChange={() => handleSelect(item.id)}
                    className={styles.input}
                  />
                  <label
                    htmlFor={inputId}
                    ref={(el) => {
                      labelRefs.current[item.id] = el;
                    }}
                    onClick={() => {
                      if (activeId === item.id) handleSelect(item.id);
                    }}
                    className={styles.label}
                  >
                    {item.label}
                  </label>
                </div>
              );
            })}

            <div
              className={styles.indicator}
              aria-hidden="true"
              style={{
                width: `${indicator.width}px`,
                transform: `translateX(${indicator.left}px)`,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
          </div>
        </nav>

        <Link
          href="/studio"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-zinc-200 transition-all active:scale-[0.98]"
        >
          <span>Launch Studio</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </header>
  );
}
