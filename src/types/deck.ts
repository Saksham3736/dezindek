export type PaletteMood =
  | 'Dark Tech'
  | 'Minimalist'
  | 'Bold & Startup'
  | 'Earth & Organic'
  | 'Editorial';

export interface ColorPalette {
  id: string;
  name: string;
  mood: PaletteMood;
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

export type RadiusOption = 'sharp' | 'subtle' | 'rounded' | 'pill';
export type ShadowOption = 'flat' | 'soft' | 'elevated';
export type WizardStep = 1 | 2 | 3 | 4 | 5;

export interface DeckRationale {
  summary: string;
  colorUsage: {
    primary: string;
    secondary: string;
    accent: string;
    neutral: string;
  };
  typographyRule: string;
  accessibilityNote: string;
}

export interface GeneratedDeckResult {
  status: 'success' | 'partial' | 'fallback';
  imageBase64: string | null;
  rationale: DeckRationale;
  message?: string;
  generatedAt: string;
}

export interface DesignDeckState {
  currentStep: WizardStep;
  maxVisitedStep: WizardStep;
  projectName: string;
  purpose: string;
  audience: string;
  vibe: string;
  colors: ColorPalette;
  typography: TypographySelection;
  styles: string[];  // 1-2 selected style names
  radius: RadiusOption;
  shadow: ShadowOption;
  result: GeneratedDeckResult | null;
  isGenerating: boolean;
  error: string | null;
}

export interface GenerateDeckPayload {
  projectName: string;
  purpose: string;
  audience: string;
  vibe: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    neutral: string;
  };
  typography: TypographySelection;
  styles: string[];
  radius: RadiusOption;
  shadow: ShadowOption;
}
