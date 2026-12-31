Here is the final file in the queue: **`prompts.md`**.

```markdown
# DEZINDEK — AI Prompt Templates (`prompts.md`)

## 1. Overview
DEZINDEK makes two targeted Gemini API calls inside `POST /api/generate-deck` (or one combined workflow depending on the model tier):
1. **Text / Reasoning Prompt:** Generates a concise, actionable design rationale and color usage rules as strict JSON.
2. **Image Generation Prompt:** Generates the clean, presentation-ready visual infographic poster using the user's exact palette, typography, and style tokens.

---

## 2. Text / Reasoning Prompt (Structured JSON Output)

Use this system + user prompt with Gemini to produce the companion design guidance rendered beside the infographic.

### System Instruction
```text
You are a senior UI/UX Design Systems Architect. Given a project's context, 4-color palette, 3-font typography pairing, and visual style tokens, return a concise, practical design system summary strictly in valid JSON. Do not include markdown fences or commentary outside the JSON.

```

### User Prompt Template

```text
Analyze this design system specification and return structured usage guidelines:

- Project Name: {{projectName}}
- Purpose / Industry: {{purpose}}
- Target Audience: {{audience}}
- Vibe / Tone: {{vibe}}
- Colors:
  - Primary: {{primary}}
  - Secondary: {{secondary}}
  - Accent: {{accent}}
  - Neutral / Background: {{neutral}}
- Typography:
  - Display / Heading: {{heading}}
  - Body Text: {{body}}
  - Monospace / UI Labels: {{mono}}
- Visual Style: {{styles}}
- Border Radius: {{radius}}
- Shadow / Elevation: {{shadow}}

Return strictly this JSON structure:
{
  "summary": "1-2 sentence overview of why this system fits the purpose and audience.",
  "colorUsage": {
    "primary": "Specific UI usage rule (e.g., primary CTAs, active indicators).",
    "secondary": "Specific UI usage rule (e.g., secondary buttons, charts, highlights).",
    "accent": "Specific UI usage rule (e.g., alerts, badges, micro-accents).",
    "neutral": "Specific UI usage rule (e.g., canvas background, surfaces)."
  },
  "typographyRule": "1 sentence on pairing hierarchy and recommended spacing/weight.",
  "accessibilityNote": "Brief note on contrast pairing and readability best practices."
}

```

---

## 3. Image Generation Prompt (Infographic Poster)

Use this template for the Gemini image generation call. Keeping layout instructions explicit reduces clutter and helps maintain visual hierarchy.

### Prompt Template

```text
Create a clean, modern, high-resolution UI/UX design system infographic poster (aspect ratio 16:9 or 4:5) for a "{{purpose}}" project named "{{projectName}}" aimed at "{{audience}}".

Aesthetic & Layout Direction:
- Visual style: {{styles}}
- Overall mood: {{vibe}}
- UI component corners: {{radius}} corners with {{shadow}} elevation.
- Clean Swiss-inspired modular bento grid layout, generous whitespace, crisp thin dividers, presentation-ready Behance/Dribbble showcase quality.

Strict Color Palette (use ONLY these core colors accurately):
- Primary: {{primary}}
- Secondary: {{secondary}}
- Accent: {{accent}}
- Background / Neutral: {{neutral}}

Required Visual Sections in the Infographic:
1. Header Block: Bold title "{{projectName}}" with subtitle "{{purpose}} Design System".
2. Color Palette Swatches: Four large side-by-side color blocks showing {{primary}}, {{secondary}}, {{accent}}, and {{neutral}} with clean label spacing.
3. Typography Specimen: Visual hierarchy blocks demonstrating Heading style ({{heading}}), Body text ({{body}}), and Monospace/UI label ({{mono}}).
4. Sample UI Components: Mini preview cards showing a Primary button, Secondary button, Badge tag, Input field, and a small stat card styled with {{radius}} corners and {{shadow}} depth.
5. Mood & Style Tags: Subtle visual swatches or icons reflecting "{{styles}}".

Quality Constraints:
- Flat front-facing graphic design poster (no angled mockup, no hands, no laptop frame, no desk background).
- Ultra-sharp vector-like clarity, balanced alignment, minimal text density, zero watermarks.

```

---

## 4. Prompt Injection & Safety Helpers (`src/lib/promptBuilder.ts`)

Before interpolating user inputs into either template:

1. **Sanitize length:** Clamp `projectName` to 40 characters and `vibe` to 140 characters.
2. **Validate hex values:** Ensure all 4 color strings match `/^#[0-9A-Fa-f]{6}$/`.
3. **Strip line breaks / control chars:** Replace `\n` and `\r` in free-text inputs with single spaces so user text cannot break prompt formatting.
4. **Hybrid Poster Strategy:** Even with strong prompts, small hex codes or font names in generated images can occasionally blur or misspell. Keep the AI poster paired with your HTML/CSS-rendered **Spec Summary & Copyable Code Panel** so developers always get exact, verified values.

```

