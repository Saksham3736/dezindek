# DEZINDEK — Project Index & Status Tracker (`index.md`)

> **Last Updated:** 2026-12-31
> **Current Phase:** Phase 5 — Build Verification & Polish
> **Live Sync:** Always read and update this file alongside `master_prompt.md` whenever a feature, file, or bug fix is completed.

---

## 1. Documentation Index
- [x] `goal.md` — Vision, objectives, target users, MVP success metrics
- [x] `prd.md` — Functional requirements (Steps 1–5), non-functional specs, edge cases
- [x] `design.md` — Dark-mode UI shell tokens, Netflix-style carousels, component specs
- [x] `architecture.md` — Tech stack, folder structure, TypeScript schema, API contract
- [x] `prompts.md` — Gemini Text/Reasoning JSON prompt & Infographic Image prompt
- [x] `index.md` — Build status tracker (this file)
- [x] `master_prompt.md` — Living AI context prompt linked to `index.md`

---

## 2. What Is Built

### Phase 1: Project Setup, Core Schema & Shell
- [x] Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 configured (`package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `.gitignore`, `.env.example`, `public/favicon.svg`)
- [x] Local dependencies installed in project `node_modules` (`zustand`, `framer-motion`, `lucide-react`, `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `html-to-image`, `@google/genai`, `zod`)
- [x] `src/types/deck.ts` — Full TypeScript interfaces (`ColorPalette`, `TypographySelection`, `DesignDeckState`, `GeneratedDeckResult`, `GenerateDeckPayload`)
- [x] `src/store/useDeckStore.ts` — Zustand store with non-linear step navigation, palette shuffle, inline hex editing, style toggle (1–2), radius/shadow toggles, and full `randomizeAll()`
- [x] `src/data/palettes.ts` — 25 curated 4-color palettes across 5 mood rows
- [x] `src/data/fonts.ts` — Curated Google Fonts catalog across Heading, Body, and Mono + dynamic URL builder
- [x] `src/data/styles.ts` — 6 visual styles, Border Radius (`Sharp` / `Subtle` / `Rounded` / `Pill`), Shadow Depth (`Flat` / `Soft` / `Elevated`), and Purpose preset chips
- [x] `src/app/layout.tsx` & `src/app/globals.css` — Dark-mode-first shell tokens (`#09090B`, `#121215`, `#1A1A1F`, `#27272A`) + `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`
- [x] `src/components/layout/TopStepper.tsx` — Responsive sticky stepper (desktop labeled bar, mobile pills + progress bar) + Randomize button
- [x] `src/components/layout/BottomActionBar.tsx` — Persistent sticky bar with 4 live color dots, Back, and Continue / Generate / Regenerate CTA

### Phase 2: Local Utilities & Shared Components
- [x] `src/lib/contrast.ts` — WCAG luminance, contrast ratio, rating badge, readable ink picker, hex normalization
- [x] `src/lib/codeGenerators.ts` — Instant client-side CSS `:root` variables & Tailwind `theme.extend` config generator
- [x] `src/lib/promptBuilder.ts` — Input sanitization, Gemini rationale JSON prompt, infographic poster prompt, and local fallback rationale
- [x] `src/components/shared/PaletteCard.tsx` — 4-color horizontal strip card (40/25/15/20 hierarchy) with hover metadata & selection ring
- [x] `src/components/shared/ContrastBadge.tsx` — WCAG contrast badge widget
- [x] `src/components/shared/CodeExportPanel.tsx` — Tabbed CSS / Tailwind code panel with one-click copy confirmation

### Phase 3: Three.js 3D Layer (`ssr: false`)
- [x] `src/components/three/AmbientPrismCanvas.tsx` — Lightweight floating frosted glass prisms tinting dynamically to Primary/Secondary/Accent with pointer parallax, `dpr={[1, 1.5]}`, off-screen pause, and reduced-motion/low-power CSS fallback
- [x] `src/components/three/Deck3DPreview.tsx` — Rotatable 3D stacked card deck preview inside Step 4 reflecting active colors, border radius, and elevation depth with WebGL/reduced-motion CSS fallback

### Phase 4: Wizard Steps 1–5 & Gemini Backend
- [x] `src/components/steps/Step1Purpose.tsx` — Project context brief over live ambient 3D prism canvas
- [x] `src/components/steps/Step2ColorPicker.tsx` — Inline hex editor + native color picker + Shuffle + 5 Netflix-style `snap-x` mood carousels with desktop hover arrows
- [x] `src/components/steps/Step3Typography.tsx` — 3-category font picker with dynamic Google Fonts injection & sticky Live Preview Card
- [x] `src/components/steps/Step4StyleSpecs.tsx` — 2×3 demonstrative visual style grid + Border Radius & Shadow Depth toggles + interactive 3D Token Deck
- [x] `src/components/steps/Step5Output.tsx` — 2-column deliverable screen with `AI Poster` / `Exact Spec Card (HTML)` toggle, zoom modal, PNG export (`html-to-image`), Print/PDF, rationale, contrast badge, and copyable code panel
- [x] `src/app/api/generate-deck/route.ts` — Server-side `POST /api/generate-deck` with Zod validation, `@google/genai` text + image calls, rate-limit handling, and graceful fallback when `GEMINI_API_KEY` is missing or unavailable
- [x] `src/app/page.tsx` — Welcome Landing Page → Transformation Animation → Scroll-Driven 5-Step Showcase → Creator Spotlight
- [x] `src/app/studio/page.tsx` — Main 5-step interactive wizard shell with Framer Motion transitions & `?step=` deep-link support
- [x] `src/data/creator.ts` — Single editable config file for creator photo, name, role, bio, and social links
- [x] `src/components/landing/` — `LandingNav.tsx`, `WelcomeHero.tsx`, `TransformationStage.tsx`, `ScrollShowcase.tsx`, `CreatorSection.tsx`

---

## 3. What Is Remaining
- [ ] Add optional `.env.local` with real `GEMINI_API_KEY` for live Gemini AI image poster + rationale generation
- [ ] Optional: add `localStorage` persistence middleware to `useDeckStore.ts`
- [ ] Deploy to Vercel with environment variables configured

---

## 4. Changelog
- **2026-12-31:** Created all core planning docs (`goal.md`, `prd.md`, `design.md`, `architecture.md`, `prompts.md`, `index.md`, `master_prompt.md`).
- **2026-12-31:** Built complete **DEZINDEK** Next.js 16 + TypeScript + Tailwind v4 + Zustand + Framer Motion + Three.js (`@react-three/fiber` / `@react-three/drei`) + `@google/genai` MVP across Steps 1–5, shared components, utilities, and `/api/generate-deck`.
- **2026-12-31:** Verified clean `npx tsc --noEmit` and `npm run build` (Next.js 16.5.3 Turbopack; `/` static, `/api/generate-deck` dynamic).
- **2026-12-31:** Tested live `GEMINI_API_KEY` from `.env`, updated deprecated model defaults in [route.ts](src/app/api/generate-deck/route.ts) to `gemini-3.5-flash-lite` (with automatic fallback chain including `gemini-3.5-flash`, `gemini-3.1-flash-lite`, `gemini-flash-latest`) and `gemini-2.5-flash-image`, and verified live rationale generation via `gemini-3.5-flash` on `http://localhost:3000`.
- **2026-12-31:** Fixed `html-to-image` cross-origin `SecurityError` (`cssRules` access denied on Google Fonts stylesheet) by adding `crossOrigin="anonymous"` to dynamic font `<link>` tags in `Step3Typography.tsx` and `Step5Output.tsx`, and passing `fontEmbedCSS` (with `skipFonts: true` fallback) in `handleDownloadPng()`.
- **2026-12-31:** Built the new story-driven `/` landing experience (`WelcomeHero`, scroll-scrubbed `TransformationStage`, sticky 5-step `ScrollShowcase`, and `CreatorSection` placeholder driven by `src/data/creator.ts`), moved the existing 5-step wizard intact to `/studio`, and linked `TopStepper` wordmark back to `/`. Verified `npx tsc --noEmit` (0 errors) and HTTP 200 on both `/` and `/studio`.
- **2026-12-31:** Added the Uiverse.io `GeneratingLoader` component (by `dexter-st`, CSS Module scoped with MIT license credit) in `src/components/shared/GeneratingLoader.tsx` & `.module.css`, and wired it as the full-stage loading state in `Step5Output.tsx` while `/api/generate-deck` is running.
- **2026-12-31:** Added the Uiverse.io 3D `OrbitCardCarousel` (by `ilkhoeri`, CSS Module scoped with MIT license credit) into `WelcomeHero.tsx`, and added the animated `WelcomeSplash` intro loader that transforms directly into the `/` landing page on load.
- **2026-12-31:** Fixed home page element arrangement issues across `WelcomeHero.tsx` (2-column split desktop hero, stacked mobile visual-above-text, flow-positioned Scroll hint), `OrbitCardCarousel.module.css` (true flex centering, removed `-2.5px` offset, responsive `--translateZ`), `TransformationStage.tsx` (viewport-safe scatter offsets, clear heading spacing), `ScrollShowcase.tsx` (aligned sticky stage, `amount: 0.3` chapter trigger, tightened Chapter 4 mobile offsets), and `CreatorSection.tsx` (normalized padding + `scroll-mt-16` anchors).
- **2026-12-31:** Replaced Creator Spotlight placeholders with **Saksham Kumar's** real profile (`public/saksham.jpeg`, bio, 6 technical competencies, and LinkedIn, GitHub, LeetCode, HackerRank, Instagram, and email links) in `src/data/creator.ts` and `CreatorSection.tsx`, with compact `4:5` mobile portrait scaling.
- **2026-12-31:** Fixed sticky-scroll blank space bug caused by `overflow-x: hidden` on `html, body` (switched to `overflow-x: clip` in `globals.css` and `src/app/studio/page.tsx`), removed extra opacity wrapper in `src/app/page.tsx`, and tightened `TransformationStage.tsx` (`h-[145vh]`, overlapping raw→deck opacity so no blank frame appears).
- **2026-12-31:** Replaced the plain `LandingNav` section links with the Uiverse.io pill radio navigation (by `srinivasaiml`, CSS Module scoped with MIT license credit) featuring smooth scroll-to-section animation and scroll-spy indicator tracking.
- **2026-12-31:** Fixed `LandingNav` overlap by switching it to `fixed top-0 z-40` (with `pt-16` on `<main>`), replaced browser `scrollIntoView` with a custom `easeInOutCubic` `requestAnimationFrame` smooth scroller, eased the pill indicator transition to `0.45s`, and added `useSpring` to `TransformationStage` for silky scroll-linked motion.
