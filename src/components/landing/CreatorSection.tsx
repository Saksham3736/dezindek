'use client';

import Link from 'next/link';
import { ArrowUpRight, Camera, MapPin, Sparkles } from 'lucide-react';
import { CREATOR_PROFILE } from '@/data/creator';

export function CreatorSection() {
  return (
    <>
      <section
        id="creator"
        className="bg-[#09090B] px-4 sm:px-6 lg:px-8 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
              Built By
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
              Meet the creator behind DEZINDEK.
            </h2>
          </div>

          {/* Creator Spotlight Card (driven by src/data/creator.ts) */}
          <div className="relative overflow-hidden rounded-3xl border border-[#27272A] bg-[#121215] p-6 sm:p-10">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-7 text-center sm:text-left">
              {/* Avatar / Photo Placeholder */}
              <div className="shrink-0">
                {CREATOR_PROFILE.avatarUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={CREATOR_PROFILE.avatarUrl}
                    alt={CREATOR_PROFILE.name}
                    className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl border border-white/15 object-cover shadow-2xl"
                  />
                ) : (
                  <div className="flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-[#3F3F46] bg-[#09090B] text-[#71717A]">
                    <span className="font-display text-2xl font-extrabold text-[#F4F4F5]">
                      {CREATOR_PROFILE.initials}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#71717A]">
                      <Camera className="h-3 w-3" /> Your Photo
                    </span>
                  </div>
                )}
              </div>

              {/* Bio & Links */}
              <div className="flex-1 min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#09090B] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    <Sparkles className="h-3 w-3 text-white" />
                    {CREATOR_PROFILE.statusBadge}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#71717A]">
                    <MapPin className="h-3 w-3" />
                    {CREATOR_PROFILE.location}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F4F4F5]">
                    {CREATOR_PROFILE.name}
                  </h3>
                  <p className="font-mono text-xs text-[#A1A1AA] mt-0.5">
                    {CREATOR_PROFILE.role}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#A1A1AA] max-w-xl">
                  {CREATOR_PROFILE.bio}
                </p>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
                  {CREATOR_PROFILE.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="inline-flex items-center gap-1 rounded-full border border-[#27272A] bg-[#1A1A1F] px-3.5 py-1.5 text-xs font-medium text-[#F4F4F5] hover:border-white/40 hover:bg-white hover:text-[#09090B] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Site Footer */}
      <footer className="border-t border-[#27272A] bg-[#09090B] px-4 sm:px-6 lg:px-8 py-8">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
              DEZINDEK
            </span>
            <span>·</span>
            <span>AI Design System &amp; Infographic Studio</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="#welcome" className="hover:text-[#F4F4F5] transition-colors">
              Top
            </a>
            <a href="#how-it-works" className="hover:text-[#F4F4F5] transition-colors">
              How It Works
            </a>
            <Link href="/studio" className="hover:text-[#F4F4F5] transition-colors">
              Studio
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
