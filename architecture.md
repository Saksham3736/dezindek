Here is the next file: **`architecture.md`**.

```markdown
# DEZINDEK — System Architecture (`architecture.md`)

## 1. High-Level Overview
**DEZINDEK** uses a lightweight, decoupled client-server architecture designed for speed, low hosting cost, and zero-database simplicity in V1. All wizard state lives on the client until the final generation step, where a single structured JSON payload is sent to the server to invoke the Gemini API securely.

```text
[ Browser / Client (React + TypeScript + Tailwind) ]
   │  • Wizard UI & Netflix-style Carousels
   │  • Client State (Zustand / React Context)
   │  • Live Preview & Dynamic Google Fonts Loader
   │  • Local Code Generator (CSS Vars / Tailwind Config)
   │
   ▼  POST /api/generate-deck (JSON Payload)
[ Backend API Layer (Next.js Route Handler OR FastAPI) ]
   │  • Payload Validation (Zod / Pydantic)
   │  • Rate Limiting & Error Handling
   │  • Prompt Builder (Injects Tokens into Template)
   │  • Gemini API Key Protection (Server Environment)
   │
   ├──► [ Gemini Text Model ]  → Design rationale, usage rules, contrast notes
   └──► [ Gemini Image Model ] → Visual Infographic Poster (PNG/Base64)
   │
   ▼  JSON Response { imageUrl/base64, rationale, fallbackSpecs }
[ Browser / Client Output Screen ]
   │  • Displays AI Infographic (with HTML/CSS Hybrid Overlay option)
   │  • One-Click Copy CSS / Tailwind
   │  • Export / Download PNG or PDF

```

---

## 2. Recommended Tech Stack

| Layer | Technology | Rationale |
| --- | --- | --- |
| **Frontend** | React + TypeScript + Tailwind CSS (Vite or Next.js) | Fast prototyping, utility-first styling, smooth carousel UI, strong type safety for token schemas. |
| **State Management** | `Zustand` or `useReducer` | Keeps non-linear step navigation fast with zero prop drilling; optional `localStorage` persistence. |
| **Backend API** | Next.js API Routes (Serverless) or Python FastAPI | Hides the Gemini API key; easy deployment on Vercel or Render. |
| **AI Integration** | Google Gemini API (`@google/genai` or `google-genai`) | Powers both structured text rationale and image generation for the infographic. |
| **Font Loading** | Dynamic Google Fonts `<link>` injection | Loads selected Heading, Body, and Mono fonts on demand without bloating initial bundle size. |
| **Export Utility** | `html-to-image` / `html2canvas` (Hybrid Fallback) | Guarantees exact, crisp hex codes & font names on exported posters even if AI image text glitches. |
| **Hosting** | Vercel | Zero-config CI/CD, free tier suitable for MVP traffic. |

---

## 3. Folder Structure

```text
dezindek/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopStepper.tsx         # 5-step header + Randomize button
│   │   │   └── BottomActionBar.tsx    # Persistent live dots + Back/Next
│   │   ├── steps/
│   │   │   ├── Step1Purpose.tsx       # Project name, industry, audience, vibe
│   │   │   ├── Step2ColorPicker.tsx   # Netflix-style mood carousels
│   │   │   ├── Step3Typography.tsx    # 3 font categories + live preview
│   │   │   ├── Step4StyleSpecs.tsx    # Visual style cards + radius/shadow
│   │   │   └── Step5Output.tsx        # Infographic viewer + code export
│   │   ├── shared/
│   │   │   ├── PaletteCard.tsx        # 4-color horizontal swatch card
│   │   │   ├── ContrastBadge.tsx      # WCAG contrast ratio checker
│   │   │   └── CodeExportPanel.tsx    # Copyable CSS / Tailwind tabs
│   ├── data/
│   │   ├── palettes.ts                # Curated 4-color sets grouped by mood
│   │   ├── fonts.ts                   # Categorized Google Fonts list
│   │   └── styles.ts                  # UI style definitions & presets
│   ├── lib/
│   │   ├── codeGenerators.ts          # Converts tokens -> CSS & Tailwind strings
│   │   ├── contrast.ts                # WCAG luminance & contrast calculator
│   │   └── promptBuilder.ts           # Shared schema/helper for AI prompt
│   ├── store/
│   │   └── useDeckStore.ts            # Global wizard state (Zustand)
│   ├── types/
│   │   └── deck.ts                    # TypeScript interfaces
│   └── app/ (or pages/api/)
│       └── api/
│           └── generate-deck/
│               └── route.ts           # Server endpoint calling Gemini API
├── .env.local                         # GEMINI_API_KEY (never committed)
├── goal.md
├── prd.md
├── design.md
├── architecture.md
└── prompts.md

```

---

## 4. Core Data Schema (`src/types/deck.ts`)

```typescript
export interface ColorPalette {
  id: string;
  name: string;
  mood: 'Dark Tech' | 'Minimalist' | 'Bold & Startup' | 'Earth & Organic' | 'Editorial';
  primary: string;   // Hex e.g. #4F46E5
  secondary: string; // Hex e.g. #06B6D4
  accent: string;    // Hex e.g. #F59E0B
  neutral: string;   // Hex e.g. #09090B
}

export interface TypographySelection {
  heading: string;   // e.g. "Space Grotesk"
  body: string;      // e.g. "Inter"
  mono: string;      // e.g. "JetBrains Mono"
}

export interface DesignDeckState {
  currentStep: 1 | 2 | 3 | 4 | 5;
  projectName: string;
  purpose: string;
  audience: string;
  vibe: string;
  colors: ColorPalette;
  typography: TypographySelection;
  styles: string[];  // 1-2 selected style names
  radius: 'sharp' | 'subtle' | 'rounded' | 'pill';
  shadow: 'flat' | 'soft' | 'elevated';
}

```

---

## 5. API Contract

### Request: `POST /api/generate-deck`

```json
{
  "projectName": "NovaPay",
  "purpose": "Fintech Mobile App",
  "audience": "Freelancers & Gen Z",
  "vibe": "Trustworthy, high-contrast, modern",
  "colors": {
    "primary": "#4F46E5",
    "secondary": "#06B6D4",
    "accent": "#F59E0B",
    "neutral": "#09090B"
  },
  "typography": {
    "heading": "Space Grotesk",
    "body": "Inter",
    "mono": "JetBrains Mono"
  },
  "styles": ["Dark Mode Tech", "Glassmorphism"],
  "radius": "rounded",
  "shadow": "soft"
}

```

### Response: `200 OK`

```json
{
  "status": "success",
  "imageBase64": "data:image/png;base64,...",
  "rationale": {
    "summary": "A high-contrast fintech palette pairing indigo trust with energetic amber accents.",
    "colorUsage": {
      "primary": "Use for main CTAs, active tabs, and key highlights.",
      "secondary": "Use for secondary actions, charts, and links.",
      "accent": "Reserve for notifications, badges, and status callouts.",
      "neutral": "Use for primary canvas backgrounds and surfaces."
    }
  }
}

```

### Error / Fallback Handling

* **`400 Bad Request`:** Missing/invalid hex codes or empty required fields.
* **`429 Too Many Requests`:** Rate limit exceeded → prompt user to wait briefly while displaying instant HTML/CSS fallback spec sheet.
* **`500 / Timeout`:** If image generation fails, return `{ status: "partial", imageBase64: null, rationale: ... }` so the frontend renders the crisp HTML-based poster fallback seamlessly.

---

## 6. Security & Performance Considerations

* **API Key Isolation:** `GEMINI_API_KEY` is accessed exclusively inside server-side API routes.
* **No Sensitive Data:** No login/PII required in V1; stateless request handling.
* **Asset Optimization:** Image responses are returned compressed or rendered cleanly with browser-native lazy decoding.
* **Client-Side Code Gen:** CSS variables and Tailwind configs are generated locally in milliseconds (`src/lib/codeGenerators.ts`)—no AI call needed for code export.

```

