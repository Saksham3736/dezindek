export interface ContrastResult {
  ratio: number;
  rating: 'AAA' | 'AA' | 'AA Large' | 'Fail';
  passesAA: boolean;
  passesAAA: boolean;
  isDarkBackground: boolean;
  recommendedTextOnPrimary: string;
  recommendedTextOnNeutral: string;
}

const HEX_REGEX = /^#([0-9A-Fa-f]{6})$/;

export function isValidHex(hex: string): boolean {
  return HEX_REGEX.test(hex.trim());
}

export function normalizeHex(input: string, fallback = '#09090B'): string {
  const trimmed = input.trim().toUpperCase();
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  if (/^#[0-9A-F]{3}$/.test(withHash)) {
    const r = withHash[1];
    const g = withHash[2];
    const b = withHash[3];
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  if (HEX_REGEX.test(withHash)) return withHash;
  return fallback.toUpperCase();
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const channels = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function getWcagRating(ratio: number): 'AAA' | 'AA' | 'AA Large' | 'Fail' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}

export function pickReadableText(backgroundHex: string): string {
  const onDark = getContrastRatio(backgroundHex, '#09090B');
  const onLight = getContrastRatio(backgroundHex, '#F4F4F5');
  return onLight >= onDark ? '#F4F4F5' : '#09090B';
}

export function analyzePaletteContrast(primary: string, neutral: string): ContrastResult {
  const ratio = getContrastRatio(primary, neutral);
  const rating = getWcagRating(ratio);
  const lumNeutral = getRelativeLuminance(neutral);
  return {
    ratio,
    rating,
    passesAA: ratio >= 4.5,
    passesAAA: ratio >= 7,
    isDarkBackground: lumNeutral < 0.35,
    recommendedTextOnPrimary: pickReadableText(primary),
    recommendedTextOnNeutral: pickReadableText(neutral),
  };
}
