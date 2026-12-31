'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function LandingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A]/80 bg-[#09090B]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#welcome" className="flex items-center gap-2.5 shrink-0 group">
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

        <nav aria-label="Landing sections" className="hidden md:flex items-center gap-7 text-xs font-medium text-[#A1A1AA]">
          <a href="#transform" className="hover:text-[#F4F4F5] transition-colors">
            Transformation
          </a>
          <a href="#how-it-works" className="hover:text-[#F4F4F5] transition-colors">
            How It Works
          </a>
          <a href="#creator" className="hover:text-[#F4F4F5] transition-colors">
            Creator
          </a>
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
