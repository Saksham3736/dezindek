# DEZINDEK — Product Requirements Document (`prd.md`)

## 1. Product Overview
**DEZINDEK** is a lightweight, single-page web application that guides designers, frontend developers, and creators through a 5-step visual wizard to define a project's design system—and uses Gemini models to synthesize those selections into a complete, presentation-ready infographic poster alongside copy-pasteable CSS and Tailwind tokens.

---

## 2. User Personas
1. **Frontend Dev (Primary):** Wants a clean palette, matching Google Fonts, and instant CSS/Tailwind variables without spending hours in Figma.
2. **UI/UX Designer (Primary):** Wants a fast moodboard and style-sheet infographic to pitch initial visual directions to clients or hackathon teams.
3. **Solo Founder / Creator:** Has a product idea and needs a cohesive visual identity deck in under 2 minutes.

---

## 3. Functional Requirements (MVP)

### Step 1: Project Purpose & Context
* **FR-1.1:** Input field for **Project Name** (optional; defaults to `"Untitled Project"`).
* **FR-1.2:** Single-select **Purpose / Industry** chips (e.g., *SaaS Dashboard, Fintech App, E-commerce, Portfolio, Agency Site, EdTech, AI Tool, Mobile App*).
* **FR-1.3:** Input for **Target Audience** (short text or preset tags like *Developers, Gen Z, Enterprise B2B, Creatives*).
* **FR-1.4:** Optional 1-sentence **Vibe / Tone Description** (e.g., *"Clean, trustworthy, high-contrast dark mode"*).

### Step 2: Netflix-Style Color Palette Picker
* **FR-2.1:** Display curated 4-color palettes (**Primary, Secondary, Accent, Neutral/Background**) organized into horizontal scrolling carousels grouped by mood (*Dark Mode Tech, Minimalist & Clean, Bold & Startup, Earth & Organic, Editorial & Luxury*).
* **FR-2.2:** Smooth horizontal scroll (`snap-x`) with left/right arrow controls for desktop users.
* **FR-2.3:** Clicking a palette card selects all 4 colors immediately and highlights the active card.
* **FR-2.4:** Inline swatch customization—clicking any of the 4 color blocks in the selected bar opens a color picker / hex input for fine-tuning.
* **FR-2.5:** A **"Shuffle Palette"** button that picks a random palette matching the selected mood.

### Step 3: Typography Selection (3 Major Categories)
* **FR-3.1:** Three distinct selection panels:
  * **Display / Headings** (e.g., *Space Grotesk, Syne, Playfair Display, Plus Jakarta Sans*)
  * **Body Text** (e.g., *Inter, DM Sans, Roboto, Lora*)
  * **Monospace / UI Labels** (e.g., *JetBrains Mono, Fira Code, Space Mono*)
* **FR-3.2:** Dynamic Google Fonts loading so every font option renders in its actual typeface.
* **FR-3.3:** **Live Typography Preview Card** that updates in real time using the user's selected colors from Step 2 and chosen fonts.

### Step 4: Visual Style & UI Specs
* **FR-4.1:** Select 1–2 visual style categories from visual cards (*Minimalist Flat, Glassmorphism, Neo-Brutalism, Soft Clay / 3D, Editorial Grid, Dark Cyber/Tech*).
* **FR-4.2:** Optional quick toggles for:
  * **Border Radius:** `Sharp (0px)` | `Subtle (6px)` | `Rounded (12px)` | `Pill (999px)`
  * **Elevation / Shadow:** `Flat` | `Soft Shadow` | `Elevated / Glow`

### Step 5: Review, AI Generation & Export
* **FR-5.1:** Summary review screen showing all chosen tokens before calling the AI.
* **FR-5.2:** **"Generate DEZINDEK"** button sends the structured JSON payload to the backend Gemini API endpoint.
* **FR-5.3:** Animated skeleton/progress loader during generation.
* **FR-5.4:** Output screen displays:
  * The **AI-generated Infographic Poster** containing all design details visually.
  * **Copyable Code Tabs:** CSS `:root` Variables & Tailwind `theme.extend` config.
  * **Download PNG / PDF** action.
  * **Edit / Regenerate** controls that jump back to any step without losing state.

---

## 4. Non-Functional Requirements
* **Performance:** Carousels and live previews must run smoothly at 60fps; initial page load under 2 seconds.
* **Security:** Gemini API keys must remain strictly server-side behind a backend API route.
* **Responsiveness:** Desktop-first (optimal for Netflix-style rows and side-by-side previews), gracefully collapsing on tablet and mobile.
* **Graceful Degradation:** If the Gemini image generation call fails or times out, the app must still display the crisp HTML-rendered spec sheet and copyable CSS/Tailwind tokens so the user never hits a dead end.
* **Accessibility:** Include a live WCAG contrast indicator badge comparing the selected `Primary` and `Neutral` colors.

---

## 5. Edge Cases
* User tries to proceed without picking a palette or font → pre-select a sensible default palette/font set so the wizard is never blocked.
* User types an invalid hex code manually → validate and revert to the previous valid hex value on blur.
* Long project names on the infographic → truncate or clamp gracefully at 40 characters in the prompt/UI.