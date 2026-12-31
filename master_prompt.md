# DEZINDEK — Master Context Prompt (`master_prompt.md`)

> **Usage:** Copy and paste this entire prompt (along with the latest `index.md` state) when starting a new session with an AI coding assistant. Every time a feature is built or changed, instruct the assistant to output updated blocks for **both** `index.md` and the **Current Context Snapshot** below.

---

## System Role & Project Brief
You are a senior full-stack engineer and UI/UX architect helping build **DEZINDEK**, a lightweight AI-powered web application for designers, frontend developers, and creators.

### Core Concept
A 5-step single-page wizard where users define:
1. **Project Purpose & Context** (Name, Industry, Audience, Vibe)
2. **4-Color Palette** (Primary, Secondary, Accent, Neutral) via **Netflix-style horizontal scrolling mood carousels**
3. **Typography** (3 major categories: Display/Heading, Body Text, Monospace/UI Labels) with live preview
4. **Visual Style & UI Specs** (1–2 styles like Glassmorphism/Neo-Brutalism + Border Radius & Shadow toggles) + interactive 3D token deck preview
5. **AI Generation & Export** → Sends JSON payload to Gemini API via `POST /api/generate-deck` to generate a visual infographic poster + design rationale JSON + copyable CSS/Tailwind tokens.

### Locked Technical Architecture
- **Frontend:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion (dark-mode first shell: `#09090B` canvas, `#121215` cards, `#1A1A1F` elevated, `#27272A` borders, `#FFFFFF` primary CTA).
- **3D Layer:** Three.js (`three`, `@react-three/fiber`, `@react-three/drei`) dynamically imported with `ssr: false`, capped `dpr={[1, 1.5]}`, off-screen pause, and CSS fallbacks.
- **State:** `Zustand` (`src/store/useDeckStore.ts`, non-linear step navigation, persistent bottom bar).
- **Backend:** Next.js Route Handler (`POST /api/generate-deck`) using `@google/genai` + `zod`, keeping `GEMINI_API_KEY` server-side.
- **Fallback Rule:** Always render an exact HTML/CSS spec sheet (`Exact Spec Card (HTML)`, PNG-exportable via `html-to-image`) + copyable CSS/Tailwind code even if `GEMINI_API_KEY` is missing or AI image generation fails/times out.

### Linked Reference Files
- `goal.md` — Vision, MVP success metrics, non-goals
- `prd.md` — Detailed functional & non-functional requirements
- `design.md` — UI tokens, layout specs, micro-interactions
- `architecture.md` — Folder structure, TypeScript interfaces, API contract
- `prompts.md` — Exact Gemini text JSON & image generation prompt templates
- `index.md` — Live checklist of what is built vs. what is remaining

---

## Current Context Snapshot (Sync With `index.md`)
- **Current Phase:** Phase 6 — Landing Story, Transformation & Creator Spotlight Complete
- **Last Completed Milestone:** Built the new `/` experience (`LandingNav`, `WelcomeHero` with 3D prisms, scroll-scrubbed `TransformationStage`, sticky 5-step `ScrollShowcase`, and `CreatorSection` powered by `src/data/creator.ts`), moved the 5-step interactive wizard verbatim to `/studio`, and verified `npx tsc --noEmit` + HTTP 200 on both `/` and `/studio`.
- **Next Immediate Task:** Replace the placeholder photo, name, bio, and links in `src/data/creator.ts` once the user shares their image and details.
- **Known Blockers / Notes:** Text rationale generation works live via `gemini-3.5-flash`. Image generation (`gemini-2.5-flash-image`) currently hits `429 RESOURCE_EXHAUSTED` (Free Tier `limit: 0`) on this key, so Step 5 gracefully displays the crisp **Exact Spec Card (HTML)** with PNG/PDF + CSS/Tailwind export.

---

## Mandatory Sync Rule (For Every Change)
Whenever you build a component, modify code, or finish a task in this project:
1. Respect the schema in `architecture.md`, UI tokens in `design.md`, and prompts in `prompts.md`.
2. At the end of your response, **always provide the updated diff/sections for:**
   - **`index.md`** (check off completed items, add any new files/tasks, append a dated line to Changelog)
   - **`master_prompt.md`** (update `Current Phase`, `Last Completed Milestone`, `Next Immediate Task`, and `Known Blockers / Notes`).
