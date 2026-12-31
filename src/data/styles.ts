import type { RadiusOption, ShadowOption } from '@/types/deck';

export interface VisualStyleSpec {
  id: string;
  name: string;
  tagline: string;
  traits: string[];
}

export const VISUAL_STYLES: VisualStyleSpec[] = [
  {
    id: 'minimalist-flat',
    name: 'Minimalist Flat',
    tagline: 'Clean hairlines, crisp hierarchy, zero ornament.',
    traits: ['1px Borders', 'High Whitespace', 'Flat Layers'],
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    tagline: 'Frosted translucent panels floating over luminous depth.',
    traits: ['Backdrop Blur', 'Specular Edge', 'Layered Glow'],
  },
  {
    id: 'neo-brutalism',
    name: 'Neo-Brutalism',
    tagline: 'Hard offset shadows, bold strokes, unapologetic contrast.',
    traits: ['2px+ Borders', 'Hard Shadow', 'Bold Type'],
  },
  {
    id: 'soft-clay',
    name: 'Soft Clay/3D',
    tagline: 'Pillow-soft tactile elevation with warm dual shadows.',
    traits: ['Inner Highlight', 'Soft Bevel', 'Tactile UI'],
  },
  {
    id: 'editorial-grid',
    name: 'Editorial Grid',
    tagline: 'Swiss magazine columns, structured rules, refined pacing.',
    traits: ['Modular Grid', 'Rule Dividers', 'Typographic Focus'],
  },
  {
    id: 'dark-cyber',
    name: 'Dark Cyber/Tech',
    tagline: 'Obsidian canvas accented by razor-thin neon telemetry.',
    traits: ['Glow Accents', 'Mono Labels', 'Dark Surface'],
  },
];

export const RADIUS_OPTIONS: {
  value: RadiusOption;
  label: string;
  px: string;
  tailwind: string;
  cssValue: string;
  numeric: number;
}[] = [
  { value: 'sharp', label: 'Sharp', px: '0px', tailwind: '0px', cssValue: '0px', numeric: 0 },
  { value: 'subtle', label: 'Subtle', px: '6px', tailwind: '6px', cssValue: '0.375rem', numeric: 6 },
  { value: 'rounded', label: 'Rounded', px: '14px', tailwind: '14px', cssValue: '0.875rem', numeric: 14 },
  { value: 'pill', label: 'Pill', px: '999px', tailwind: '9999px', cssValue: '9999px', numeric: 26 },
];

export const SHADOW_OPTIONS: {
  value: ShadowOption;
  label: string;
  description: string;
  cssValue: string;
}[] = [
  {
    value: 'flat',
    label: 'Flat',
    description: 'No drop shadow',
    cssValue: 'none',
  },
  {
    value: 'soft',
    label: 'Soft',
    description: 'Diffused ambient depth',
    cssValue: '0 10px 30px -10px rgba(0, 0, 0, 0.45)',
  },
  {
    value: 'elevated',
    label: 'Elevated',
    description: 'Strong layered presence',
    cssValue: '0 24px 48px -12px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.06)',
  },
];

export const PURPOSE_PRESETS: string[] = [
  'Fintech Mobile App',
  'AI SaaS Platform',
  'Design Portfolio',
  'E-commerce Storefront',
  'Developer Tooling',
  'Wellness & Lifestyle',
  'Creator Newsletter',
  'Web3 Dashboard',
];

export function getRadiusSpec(value: RadiusOption) {
  return RADIUS_OPTIONS.find((r) => r.value === value) ?? RADIUS_OPTIONS[2];
}

export function getShadowSpec(value: ShadowOption) {
  return SHADOW_OPTIONS.find((s) => s.value === value) ?? SHADOW_OPTIONS[1];
}
