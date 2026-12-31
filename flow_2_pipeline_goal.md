[ User Clicks "Generate DesignDeck" ]
      │
      ▼
[ Frontend State Manager (JSON Payload) ]
      │  Packages: { projectName, purpose, audience,
      │              colors[4], fonts[3], style, radius }
      │
      ▼
[ Backend API Route: POST /api/generate-deck ]
      │  • Validates payload
      │  • Keeps Gemini API key hidden on server
      │  • Injects JSON values into Structured Prompt Template
      │
      ▼
[ Gemini Model Call ]
      │
      ├──► Task A (Text/Reasoning): Generates concise design rationale,
      │    usage rules (e.g., "Use Primary for CTAs only"), & contrast notes.
      │
      └──► Task B (Image Generation): Generates the visual layout /
           styled moodboard poster using the exact palette & aesthetic.
      │
      ▼
[ Hybrid Assembly Layer (Recommended) ]
      │  • Layers crisp, real HTML/CSS text (exact hex codes & font names)
      │    over/beside the AI visual so text is never garbled.
      │
      ▼
[ Response Sent to Frontend ]
      │  • Renders final Infographic + Copyable CSS/Tailwind tabs