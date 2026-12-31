'use client';

import Link from 'next/link';
import { Mail } from 'lucide-react';
import { CREATOR_PROFILE, type SocialIconKey } from '@/data/creator';

function SocialIcon({ type }: { type: SocialIconKey }) {
  switch (type) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.05 8.22C14.16 8.22 13.21 9.26 12.73 10.02V8.5H9.36C9.4 9.48 9.36 19.5 9.36 19.5H12.73V13.36C12.73 13.02 12.76 12.69 12.86 12.45C13.13 11.78 13.74 11.09 14.77 11.09C16.12 11.09 16.71 12.11 16.71 13.6V19.5H20.08V13.02H20.44Z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.22C2 16.74 4.87 20.57 8.84 21.92C9.34 22.01 9.52 21.7 9.52 21.43C9.52 21.19 9.51 20.38 9.51 19.52C7 19.99 6.35 18.88 6.15 18.31C6.04 18.02 5.55 17.13 5.12 16.89C4.77 16.7 4.27 16.23 5.11 16.22C5.9 16.21 6.46 16.96 6.65 17.27C7.55 18.82 8.99 18.38 9.56 18.11C9.65 17.44 9.91 16.99 10.2 16.73C7.98 16.47 5.66 15.6 5.66 11.72C5.66 10.62 6.05 9.71 6.68 9C6.58 8.74 6.23 7.7 6.78 6.3C6.78 6.3 7.62 6.03 9.52 7.34C10.32 7.11 11.16 7 12 7C12.84 7 13.68 7.11 14.48 7.34C16.38 6.02 17.22 6.3 17.22 6.3C17.77 7.7 17.42 8.74 17.32 9C17.95 9.71 18.34 10.61 18.34 11.72C18.34 15.61 16.01 16.47 13.79 16.73C14.16 17.05 14.48 17.67 14.48 18.63C14.48 20.01 14.47 21.12 14.47 21.43C14.47 21.7 14.65 22.02 15.16 21.92C19.13 20.57 22 16.73 22 12.22C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
        </svg>
      );
    case 'hackerrank':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm-1.14 17.14h-1.8v-4.27H6.74v4.27h-1.8V6.86h1.8v4.27h2.32V6.86h1.8v10.28zm8.2 0h-5.88v-1.74h1.74V8.6h-1.74V6.86h5.88V8.6h-1.74v6.8h1.74v1.74z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4.5 w-4.5 fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case 'email':
    default:
      return <Mail className="h-4.5 w-4.5" />;
  }
}

export function CreatorSection() {
  return (
    <>
      <section
        id="creator"
        className="scroll-mt-16 bg-[#09090B] px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
              Built By
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
              Meet the creator behind DEZINDEK.
            </h2>
          </div>

          {/* Creator Spotlight Card */}
          <div className="relative overflow-hidden rounded-3xl border border-[#27272A] bg-[#121215] shadow-2xl shadow-black/50">
            <div
              className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col md:flex-row md:items-stretch">
              {/* Portrait Image: Compact & properly proportioned on mobile; full editorial panel on desktop */}
              <div className="flex shrink-0 items-center justify-center pt-7 md:pt-0">
                <div className="relative w-32 sm:w-40 md:w-[290px] lg:w-[325px] aspect-[4/5] md:aspect-auto md:h-full overflow-hidden rounded-2xl md:rounded-none md:rounded-l-3xl border border-white/15 md:border-0 md:border-r md:border-[#27272A] bg-[#09090B] shadow-xl md:shadow-none">
                  {CREATOR_PROFILE.avatarUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={CREATOR_PROFILE.avatarUrl}
                      alt={CREATOR_PROFILE.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-3xl font-extrabold text-[#F4F4F5]">
                      {CREATOR_PROFILE.initials}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Content Panel */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10 text-center md:text-left">
                <div>
                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] bg-gradient-to-r from-white via-zinc-100 to-indigo-200 bg-clip-text text-transparent">
                    {CREATOR_PROFILE.name}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#22D3EE]">
                    {CREATOR_PROFILE.role}
                  </p>
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA] max-w-xl mx-auto md:mx-0">
                    {CREATOR_PROFILE.bio}
                  </p>
                </div>

                {/* Divider + 2-column Competencies & Socials */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 gap-6 border-t border-[#27272A] pt-6">
                  {/* Technical Competencies */}
                  <div className="sm:col-span-7 space-y-3">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                      Technical Competencies
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2">
                      {CREATOR_PROFILE.competencies.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#27272A] bg-[#1A1A1F] px-3 py-1.5 text-xs font-medium text-[#E4E4E7] hover:border-white/25 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Connect & Collaborate */}
                  <div className="sm:col-span-5 space-y-3">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                      Connect &amp; Collaborate
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2.5">
                      {CREATOR_PROFILE.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          aria-label={link.label}
                          title={link.label}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#27272A] bg-[#1A1A1F] text-[#E4E4E7] hover:border-white/40 hover:bg-white hover:text-[#09090B] transition-all"
                        >
                          <SocialIcon type={link.icon} />
                        </a>
                      ))}
                    </div>
                  </div>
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
            <span>Built by {CREATOR_PROFILE.name}</span>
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
