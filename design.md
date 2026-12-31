# DEZINDEK — Design System & UI/UX Spec (`design.md`)

## 1. Visual Direction & Theme
**DEZINDEK** should feel like a high-craft creative tool—dark, minimal, and neutral—so the **user's selected color palettes and typography** remain the star of the interface.

* **Theme:** Dark-mode first (high contrast, subtle glass/border surfaces, zero visual clutter).
* **Layout Philosophy:** Generous whitespace, crisp `1px` borders, smooth horizontal scrolling rows, and immediate live previews.

---

## 2. Color Palette (App Shell UI)

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Background** | `--bg-canvas` | `#09090B` | Main application background (deep zinc/obsidian). |
| **Surface / Card** | `--bg-surface` | `#121215` | Wizard cards, preview panels, modals. |
| **Elevated Surface** | `--bg-elevated` | `#1A1A1F` | Hover states, active pills, dropdowns. |
| **Border** | `--border-subtle` | `#27272A` | Hairline dividers and unselected card outlines. |
| **Primary Accent** | `--accent-brand` | `#FFFFFF` | Primary CTA buttons, active step indicator. |
| **Text Primary** | `--text-primary` | `#F4F4F5` | Headings, active labels. |
| **Text Secondary** | `--text-secondary` | `#A1A1AA` | Helper text, descriptions, metadata. |
| **Text Muted** | `--text-muted` | `#71717A` | Inactive steps, disabled buttons. |

---

## 3. Typography (App Shell UI)
* **Headings / UI:** `Plus Jakarta Sans` or `Inter` (clean geometric sans, tight tracking `-0.02em` on headings).
* **Body Copy:** `Inter` (`14px`–`15px`, line-height `1.6`).
* **Hex Codes / Tokens / Specs:** `JetBrains Mono` (`12px`–`13px`, uppercase for hex codes).

---

## 4. Layout & Core Components

### A. Top Navigation & Progress Bar (Sticky)
* **Left:** **DEZINDEK** wordmark (bold, tight tracking, minimal geometric icon mark).
* **Center:** Interactive 5-step horizontal stepper (`01 Purpose` → `02 Colors` → `03 Fonts` → `04 Style` → `05 Generate`). Clicking any completed or visited step jumps directly to it.
* **Right:** Quick **"Randomize"** button (fills all steps with a tasteful combo for fast exploration).

### B. Netflix-Style Color Palette Carousel (Step 2)
* **Row Structure:** Stacked mood rows (e.g., *Dark Mode Tech*, *Minimalist & Clean*, *Bold & Startup*, *Earth & Organic*).
* **Card Anatomy (4-Color Strip):**
  * Landscape card (`260px`–`300px` wide, `140px` tall) with `12px` border radius.
  * Divided side-by-side into 4 vertical color swatches with subtle width hierarchy (`Primary 40%`, `Secondary 25%`, `Accent 15%`, `Neutral 20%`).
  * Hovering slightly scales the card (`scale: 1.03`) and reveals the palette name + hex codes cleanly.
  * Selected card displays a crisp `2px` white ring and a checkmark badge.
* **Scroll Behavior:** CSS `overflow-x-auto snap-x snap-mandatory`, hidden native scrollbar, plus floating `<` and `>` arrow buttons on hover.

### C. Typography Pairing Panel (Step 3)
* **Split View:** Left column (60%) for selecting fonts across 3 tabs/sections (**Heading**, **Body**, **Mono**); right column (40%) sticky **Live Preview Card**.
* **Live Preview Card:** Renders a mock mini-UI (Hero heading, paragraph, button, badge, and code tag) using the **exact 4 colors from Step 2** and the **3 active fonts**.

### D. Style & UI Spec Grid (Step 4)
* **Visual Cards (2x3 Grid):** Each card visually *demonstrates* its style (e.g., the *Neo-Brutalism* card actually has a hard offset shadow and thick border; the *Glassmorphism* card has backdrop blur).
* **Control Strip Below Grid:** Segmented pill toggles for **Border Radius** (`Sharp / Subtle / Rounded / Pill`) and **Shadow Depth** (`Flat / Soft / Elevated`).

### E. Persistent Bottom Selection Bar (Steps 2–4)
* Compact floating bar at the bottom showing:
  * 4 tiny circular color dots of the active palette
  * Active Heading font name
  * **Back** button | **Continue →** primary white button

### F. Output Screen (Step 5)
* **2-Column Split:**
  * **Left (65%):** High-resolution generated **DEZINDEK Infographic Poster** with zoom-on-click modal.
  * **Right (35%):** Action panel with **Download PNG**, **Copy CSS Variables**, **Copy Tailwind Config**, and **Edit / Regenerate**.

---

## 5. Motion & Micro-Interactions
* **Step Transitions:** Subtle horizontal slide + fade (`200ms ease-out`).
* **Hover States:** Palette cards scale smoothly (`150ms cubic-bezier`).
* **Copy Confirmation:** Button label switches from `Copy CSS` to `Copied ✓` for 1.5s.
* **Loading State (AI Generation):** Shimmering skeleton card displaying rotating status messages (*"Analyzing project context..."*, *"Composing color hierarchy..."*, *"Rendering infographic poster..."*).