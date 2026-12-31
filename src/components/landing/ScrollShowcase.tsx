'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Code2,
  Layers,
  Palette,
  ShieldCheck,
  Sparkles,
  Type,
} from 'lucide-react';

interface ShowcaseChapter {
  id: number;
  num: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  accentHex: string;
  secondaryHex: string;
  tertiaryHex: string;
  paletteName: string;
}

const CHAPTERS: ShowcaseChapter[] = [
  {
    id: 1,
    num: '01',
    tag: 'Purpose & Context',
    title: 'Anchor every visual choice in what you are building.',
    description:
      'Start with a fast 30-second brief: Project Name, Industry, Target Audience, and a one-sentence vibe. DEZINDEK threads this context into your live previews and Gemini rationale.',
    bullets: [
      'Clickable industry preset chips for zero blank-page friction',
      '140-char vibe statement steers AI tone and color rules',
      'Non-linear stepper lets you jump back anytime without losing edits',
    ],
    accentHex: '#6366F1',
    secondaryHex: '#06B6D4',
    tertiaryHex: '#F59E0B',
    paletteName: 'Nova Electric',
  },
  {
    id: 2,
    num: '02',
    tag: '4-Color Mood Carousels',
    title: 'Browse Netflix-style color rows built for real UI hierarchy.',
    description:
      'Pick from 25 curated palettes grouped across 5 moods — Dark Mode Tech, Minimalist, Bold & Startup, Earth & Organic, and Editorial. Edit any hex inline or hit Shuffle.',
    bullets: [
      'Weighted 40% Primary / 25% Secondary / 15% Accent / 20% Neutral strip',
      'Smooth touch-swipe carousels on mobile & hover arrows on desktop',
      'Instant native color picker + hex validation + WCAG contrast badge',
    ],
    accentHex: '#FF5A1F',
    secondaryHex: '#1D4ED8',
    tertiaryHex: '#FACC15',
    paletteName: 'Launch Flare',
  },
  {
    id: 3,
    num: '03',
    tag: '3-Role Typography Pairing',
    title: 'Preview Heading, Body, and Mono fonts together live.',
    description:
      'Select across Display/Heading, Body Text, and Monospace/UI labels. Google Fonts load dynamically on demand so your live mini-UI reflects your exact colors and fonts instantly.',
    bullets: [
      'Curated geometric, editorial serif, neo-brutal, and mono pairings',
      'Sticky live mock card styled with your chosen Step 2 palette',
      'Zero bundle bloat — fonts load on the fly',
    ],
    accentHex: '#10B981',
    secondaryHex: '#38BDF8',
    tertiaryHex: '#A3E635',
    paletteName: 'Terminal Pulse',
  },
  {
    id: 4,
    num: '04',
    tag: 'Style, Radius & 3D Depth',
    title: 'See your UI tokens physically stacked in 3D space.',
    description:
      'Combine 1–2 visual styles — like Glassmorphism, Neo-Brutalism, or Dark Cyber/Tech — then toggle Border Radius and Shadow Depth while rotating your live 3D Token Deck.',
    bullets: [
      'Demonstrative 2×3 style cards that actually look like their style',
      'Sharp, Subtle, Rounded, or Pill corner radius toggles',
      'Flat, Soft, or Elevated layers rendered via Three.js with CSS fallback',
    ],
    accentHex: '#A855F7',
    secondaryHex: '#EC4899',
    tertiaryHex: '#22D3EE',
    paletteName: 'Synthwave Core',
  },
  {
    id: 5,
    num: '05',
    tag: 'AI Rationale & Export',
    title: 'Walk away with a crisp poster and ship-ready code.',
    description:
      'Generate structured design rationale via Gemini API alongside a toggleable Exact Spec Card (HTML), live WCAG rating, high-res PNG/PDF export, and copy-pasteable CSS & Tailwind tokens.',
    bullets: [
      'AI Poster / Exact Spec Card (HTML) toggle guarantees crisp hex codes',
      'One-click Copy CSS :root variables & Tailwind theme.extend config',
      'Graceful local fallback ensures exports always work even offline',
    ],
    accentHex: '#D4AF37',
    secondaryHex: '#A3A3A3',
    tertiaryHex: '#DC2626',
    paletteName: 'Atelier Noir',
  },
];

function ChapterVisual({ chapter }: { chapter: ShowcaseChapter }) {
  return (
    <div className="rounded-2xl border border-[#27272A] bg-[#121215] p-5 sm:p-6 shadow-2xl overflow-hidden">
      {/* Top window bar */}
      <div className="flex items-center justify-between border-b border-[#27272A] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full transition-colors duration-300"
            style={{ backgroundColor: chapter.accentHex }}
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
            Step {chapter.num} · {chapter.tag}
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#71717A]">{chapter.paletteName}</span>
      </div>

      {chapter.id === 1 && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-3">
              <p className="font-mono text-[9px] text-[#71717A]">PROJECT</p>
              <p className="mt-1 font-display text-sm font-bold text-[#F4F4F5]">NovaPay</p>
            </div>
            <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-3">
              <p className="font-mono text-[9px] text-[#71717A]">AUDIENCE</p>
              <p className="mt-1 text-sm font-medium text-[#F4F4F5]">Freelancers &amp; Gen Z</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['Fintech Mobile App', 'AI SaaS Platform', 'Design Portfolio', 'Developer Tooling'].map(
              (chip, i) => (
                <span
                  key={chip}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium border ${
                    i === 0
                      ? 'bg-white text-[#09090B] border-white'
                      : 'bg-[#09090B] text-[#A1A1AA] border-[#27272A]'
                  }`}
                >
                  {chip}
                </span>
              ),
            )}
          </div>
          <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-3">
            <p className="font-mono text-[9px] text-[#71717A]">ONE-SENTENCE VIBE</p>
            <p className="mt-1 text-xs text-[#E4E4E7]">
              Trustworthy, high-contrast, effortlessly modern.
            </p>
          </div>
        </div>
      )}

      {chapter.id === 2 && (
        <div className="space-y-3.5">
          <div className="flex h-28 w-full overflow-hidden rounded-xl ring-2 ring-white/80">
            <div className="h-full" style={{ width: '40%', backgroundColor: chapter.accentHex }} />
            <div className="h-full" style={{ width: '25%', backgroundColor: chapter.secondaryHex }} />
            <div className="h-full" style={{ width: '15%', backgroundColor: chapter.tertiaryHex }} />
            <div className="h-full" style={{ width: '20%', backgroundColor: '#0E0E11' }} />
          </div>
          <div className="grid grid-cols-4 gap-2 font-mono text-[10px]">
            {[
              { lbl: '40%', hex: chapter.accentHex },
              { lbl: '25%', hex: chapter.secondaryHex },
              { lbl: '15%', hex: chapter.tertiaryHex },
              { lbl: '20%', hex: '#0E0E11' },
            ].map((s) => (
              <div key={s.lbl} className="rounded-lg border border-[#27272A] bg-[#09090B] p-2 text-center">
                <p className="text-[#71717A] text-[9px]">{s.lbl}</p>
                <p className="mt-0.5 text-[#F4F4F5] font-semibold">{s.hex}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-300 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <Palette className="h-3.5 w-3.5" /> Inline Hex Editing Ready
            </span>
            <span>AA / AAA</span>
          </div>
        </div>
      )}

      {chapter.id === 3 && (
        <div className="rounded-xl border border-white/10 bg-[#0A0F14] p-5 space-y-4">
          <span
            className="inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase"
            style={{ backgroundColor: chapter.tertiaryHex, color: '#09090B' }}
          >
            Live Pairing Preview
          </span>
          <h4 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white leading-tight">
            Clarity moves fast.
          </h4>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Expressive display headings paired with crisp humanist body copy and tabular monospace
            tokens — automatically tinted to your palette.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <span
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#09090B]"
              style={{ backgroundColor: chapter.accentHex }}
            >
              Primary CTA
            </span>
            <span
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#09090B]"
              style={{ backgroundColor: chapter.secondaryHex }}
            >
              Secondary
            </span>
            <Type className="ml-auto h-4 w-4 text-zinc-500" />
          </div>
        </div>
      )}

      {chapter.id === 4 && (
        <div className="space-y-4">
          <div className="relative flex h-40 items-center justify-center rounded-xl border border-[#27272A] bg-[#09090B] bg-shell-grid overflow-hidden">
            {/* Layered CSS 3D Stack preview */}
            <div
              className="absolute h-24 w-44 rounded-2xl border border-white/15 bg-[#121215] shadow-2xl"
              style={{ transform: 'translate(-22px, 16px) rotate(-8deg)' }}
            />
            <div
              className="absolute h-24 w-44 rounded-2xl border border-white/20 shadow-2xl"
              style={{
                backgroundColor: chapter.secondaryHex,
                transform: 'translate(-6px, 2px) rotate(-3deg)',
              }}
            />
            <div
              className="absolute h-24 w-44 rounded-2xl border border-white/30 shadow-2xl flex items-end p-3"
              style={{
                backgroundColor: chapter.accentHex,
                transform: 'translate(10px, -12px) rotate(3deg)',
              }}
            >
              <span className="font-mono text-[10px] font-bold text-white uppercase tracking-wider">
                3D Token Layer
              </span>
            </div>
            <div
              className="absolute h-6 w-16 rounded-full border border-white/30 shadow-lg"
              style={{
                backgroundColor: chapter.tertiaryHex,
                transform: 'translate(42px, -38px) rotate(6deg)',
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="flex items-center justify-between rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-2 text-[#A1A1AA]">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3 w-3 text-[#F4F4F5]" /> Radius
              </span>
              <span className="text-[#F4F4F5]">Rounded (14px)</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-2 text-[#A1A1AA]">
              <span>Depth</span>
              <span className="text-[#F4F4F5]">Elevated</span>
            </div>
          </div>
        </div>
      )}

      {chapter.id === 5 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl border border-[#27272A] bg-[#09090B] p-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: chapter.accentHex }} />
              <span className="text-xs font-semibold text-[#F4F4F5]">
                Gemini Design Rationale
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
              <ShieldCheck className="h-3 w-3" /> AAA
            </span>
          </div>
          <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-3.5 font-mono text-[11px] leading-relaxed text-[#A1A1AA]">
            <div className="mb-1.5 flex items-center justify-between text-[#F4F4F5]">
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5" /> CSS :root / Tailwind
              </span>
              <span className="text-[10px] text-emerald-400">Copy Ready</span>
            </div>
            <p style={{ color: chapter.accentHex }}>--brand-primary: {chapter.accentHex};</p>
            <p className="text-zinc-300">--font-heading: &quot;Space Grotesk&quot;;</p>
            <p className="text-zinc-500">--radius-brand: 0.875rem;</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white py-2 text-center text-[11px] font-semibold text-[#09090B]">
              Download PNG
            </div>
            <div className="rounded-lg border border-[#27272A] bg-[#1A1A1F] py-2 text-center text-[11px] font-medium text-[#F4F4F5]">
              Print / PDF
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ScrollShowcase() {
  const [activeId, setActiveId] = useState<number>(1);
  const activeChapter = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 relative border-b border-[#27272A]/80 bg-[#09090B] px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A] mb-3">
            How DEZINDEK Works · Step by Step
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F4F4F5] leading-[1.08]">
            Five focused steps. Zero design drift.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Scroll through each step to see how your project brief transforms into a cohesive,
            export-ready system.
          </p>
        </div>

        {/* Sticky Split Story on Desktop; Stacked Cards on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Vertical Scroll Chapters */}
          <div className="lg:col-span-6 space-y-8 lg:space-y-16">
            {CHAPTERS.map((chapter) => {
              const isActive = activeId === chapter.id;
              return (
                <motion.article
                  key={chapter.id}
                  onViewportEnter={() => setActiveId(chapter.id)}
                  viewport={{ amount: 0.3, margin: '-15% 0px -35% 0px' }}
                  onClick={() => setActiveId(chapter.id)}
                  className={`rounded-2xl border p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-white/30 bg-[#121215] shadow-xl shadow-black/40'
                      : 'border-[#27272A] bg-[#0E0E11]/80 hover:border-[#3F3F46]'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold text-[#09090B] transition-colors"
                      style={{ backgroundColor: isActive ? chapter.accentHex : '#27272A', color: isActive ? '#FFFFFF' : '#A1A1AA' }}
                    >
                      {chapter.num}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      {chapter.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F4F4F5] leading-snug">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {chapter.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {chapter.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D4D4D8]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: chapter.accentHex }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Mobile / Tablet Inline Visual */}
                  <div className="mt-6 lg:hidden">
                    <ChapterVisual chapter={chapter} />
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Right: Desktop Sticky Visual Stage */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24">
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                {CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveId(ch.id)}
                    aria-label={`Preview step ${ch.num}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      ch.id === activeId ? 'w-8 bg-white' : 'w-2 bg-[#27272A] hover:bg-[#52525B]'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                Live Stage · {activeChapter.num} / 05
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              >
                <ChapterVisual chapter={activeChapter} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Closing Action Banner */}
        <div className="mt-16 rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#121215] via-[#121215] to-[#1A1A24] p-7 sm:p-12 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Your turn to build
          </p>
          <h3 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
            Ready to craft your own design deck?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#A1A1AA]">
            Jump into the interactive 5-step studio, dial in your colors and typography, and export
            production-ready tokens in under a minute.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/studio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#09090B] hover:bg-zinc-200 transition-all"
            >
              <span>Open DEZINDEK Studio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/studio?step=2"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#27272A] bg-[#09090B] px-6 py-3.5 text-sm font-medium text-[#F4F4F5] hover:border-white/40 transition-colors"
            >
              <span>Jump straight to Colors</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
