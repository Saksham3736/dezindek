export type FontCategory = 'heading' | 'body' | 'mono';

export interface FontOption {
  name: string;
  category: FontCategory;
  styleTag: string;
  sampleWeights: string;
  googleSpec: string;
  fallback: string;
  pairingNote: string;
}

export const HEADING_FONTS: FontOption[] = [
  {
    name: 'Space Grotesk',
    category: 'heading',
    styleTag: 'Geometric Tech',
    sampleWeights: '500 · 700',
    googleSpec: 'Space+Grotesk:wght@400;500;600;700',
    fallback: 'sans-serif',
    pairingNote: 'Crisp tech personality with sharp ink traps.',
  },
  {
    name: 'Plus Jakarta Sans',
    category: 'heading',
    styleTag: 'Modern SaaS',
    sampleWeights: '600 · 800',
    googleSpec: 'Plus+Jakarta+Sans:wght@400;500;600;700;800',
    fallback: 'sans-serif',
    pairingNote: 'Friendly yet razor-sharp for product UIs.',
  },
  {
    name: 'Syne',
    category: 'heading',
    styleTag: 'Avant-Garde',
    sampleWeights: '600 · 800',
    googleSpec: 'Syne:wght@500;600;700;800',
    fallback: 'sans-serif',
    pairingNote: 'Unmistakable wide display presence for studios.',
  },
  {
    name: 'Playfair Display',
    category: 'heading',
    styleTag: 'Editorial Serif',
    sampleWeights: '500 · 700',
    googleSpec: 'Playfair+Display:wght@400;500;600;700',
    fallback: 'serif',
    pairingNote: 'High-contrast magazine serif for luxury brands.',
  },
  {
    name: 'Instrument Serif',
    category: 'heading',
    styleTag: 'Refined Serif',
    sampleWeights: '400 · Italic',
    googleSpec: 'Instrument+Serif:ital@0;1',
    fallback: 'serif',
    pairingNote: 'Contemporary editorial warmth with tight rhythm.',
  },
  {
    name: 'Archivo Black',
    category: 'heading',
    styleTag: 'Neo-Brutal',
    sampleWeights: '400 Heavy',
    googleSpec: 'Archivo+Black',
    fallback: 'sans-serif',
    pairingNote: 'Punchy poster headlines for bold startups.',
  },
  {
    name: 'Sora',
    category: 'heading',
    styleTag: 'Fintech Clean',
    sampleWeights: '500 · 700',
    googleSpec: 'Sora:wght@400;500;600;700',
    fallback: 'sans-serif',
    pairingNote: 'Balanced geometric forms built for interfaces.',
  },
  {
    name: 'Fraunces',
    category: 'heading',
    styleTag: 'Warm Organic',
    sampleWeights: '500 · 700',
    googleSpec: 'Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700',
    fallback: 'serif',
    pairingNote: 'Soft optical serif with tactile editorial charm.',
  },
];

export const BODY_FONTS: FontOption[] = [
  {
    name: 'Inter',
    category: 'body',
    styleTag: 'UI Standard',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'Inter:wght@400;500;600;700',
    fallback: 'sans-serif',
    pairingNote: 'Screen-tuned legibility at every scale.',
  },
  {
    name: 'DM Sans',
    category: 'body',
    styleTag: 'Clean Geometric',
    sampleWeights: '400 · 500 · 700',
    googleSpec: 'DM+Sans:wght@400;500;600;700',
    fallback: 'sans-serif',
    pairingNote: 'Low-contrast geometric clarity for modern products.',
  },
  {
    name: 'Manrope',
    category: 'body',
    styleTag: 'Modern Neutral',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'Manrope:wght@400;500;600;700',
    fallback: 'sans-serif',
    pairingNote: 'Semi-condensed elegance for dense dashboards.',
  },
  {
    name: 'Work Sans',
    category: 'body',
    styleTag: 'Humanist Sans',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'Work+Sans:wght@400;500;600;700',
    fallback: 'sans-serif',
    pairingNote: 'Approachable and crisp across long-form copy.',
  },
  {
    name: 'IBM Plex Sans',
    category: 'body',
    styleTag: 'Enterprise Tech',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'IBM+Plex+Sans:wght@400;500;600;700',
    fallback: 'sans-serif',
    pairingNote: 'Engineered neutrality for technical platforms.',
  },
  {
    name: 'Source Serif 4',
    category: 'body',
    styleTag: 'Editorial Read',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'Source+Serif+4:wght@400;500;600;700',
    fallback: 'serif',
    pairingNote: 'Effortless long-form reading rhythm.',
  },
];

export const MONO_FONTS: FontOption[] = [
  {
    name: 'JetBrains Mono',
    category: 'mono',
    styleTag: 'Dev Standard',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'JetBrains+Mono:wght@400;500;600;700',
    fallback: 'monospace',
    pairingNote: 'Tall x-height tailored for hex codes and tokens.',
  },
  {
    name: 'Fira Code',
    category: 'mono',
    styleTag: 'Ligature Tech',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'Fira+Code:wght@400;500;600;700',
    fallback: 'monospace',
    pairingNote: 'Classic developer clarity with clean punctuation.',
  },
  {
    name: 'IBM Plex Mono',
    category: 'mono',
    styleTag: 'Spec Sheet',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'IBM+Plex+Mono:wght@400;500;600;700',
    fallback: 'monospace',
    pairingNote: 'Architectural precision for numbers and metadata.',
  },
  {
    name: 'Space Mono',
    category: 'mono',
    styleTag: 'Retro Brutal',
    sampleWeights: '400 · 700',
    googleSpec: 'Space+Mono:wght@400;700',
    fallback: 'monospace',
    pairingNote: 'Distinctive editorial-meets-terminal character.',
  },
  {
    name: 'Roboto Mono',
    category: 'mono',
    styleTag: 'Clean Utility',
    sampleWeights: '400 · 500 · 600',
    googleSpec: 'Roboto+Mono:wght@400;500;600;700',
    fallback: 'monospace',
    pairingNote: 'Neutral, dependable tabular metrics and badges.',
  },
];

export const ALL_FONTS: FontOption[] = [...HEADING_FONTS, ...BODY_FONTS, ...MONO_FONTS];

export function buildGoogleFontsHref(fontNames: string[]): string {
  const unique = Array.from(new Set(fontNames));
  const families = unique
    .map((name) => {
      const found = ALL_FONTS.find((f) => f.name === name);
      return found ? found.googleSpec : encodeURIComponent(name).replace(/%20/g, '+');
    })
    .filter(Boolean);
  return `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap`;
}

export function getFontFamilyCss(name: string, category: FontCategory): string {
  const found = ALL_FONTS.find((f) => f.name === name);
  const fallback = found?.fallback ?? (category === 'mono' ? 'monospace' : 'sans-serif');
  return `"${name}", ${fallback}`;
}
