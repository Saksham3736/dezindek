import { create } from 'zustand';
import { CURATED_PALETTES, DEFAULT_PALETTE } from '@/data/palettes';
import { BODY_FONTS, HEADING_FONTS, MONO_FONTS } from '@/data/fonts';
import { PURPOSE_PRESETS, RADIUS_OPTIONS, SHADOW_OPTIONS, VISUAL_STYLES } from '@/data/styles';
import type {
  ColorPalette,
  DesignDeckState,
  GeneratedDeckResult,
  RadiusOption,
  ShadowOption,
  TypographySelection,
  WizardStep,
} from '@/types/deck';

interface DeckStore extends DesignDeckState {
  setStep: (step: WizardStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  setProjectField: (field: 'projectName' | 'purpose' | 'audience' | 'vibe', value: string) => void;
  selectPalette: (palette: ColorPalette) => void;
  updateColorSlot: (slot: 'primary' | 'secondary' | 'accent' | 'neutral', hex: string) => void;
  shufflePalette: () => void;
  setTypography: (category: keyof TypographySelection, fontName: string) => void;
  toggleStyle: (styleName: string) => void;
  setRadius: (radius: RadiusOption) => void;
  setShadow: (shadow: ShadowOption) => void;
  randomizeAll: () => void;
  setGenerating: (val: boolean) => void;
  setResult: (result: GeneratedDeckResult | null) => void;
  setError: (error: string | null) => void;
}

const SAMPLE_PROJECTS = [
  {
    name: 'NovaPay',
    purpose: 'Fintech Mobile App',
    audience: 'Freelancers & Gen Z',
    vibe: 'Trustworthy, high-contrast, effortlessly modern',
  },
  {
    name: 'Kinetik AI',
    purpose: 'AI SaaS Platform',
    audience: 'Product teams & founders',
    vibe: 'Precision-engineered, dark, unmistakably fast',
  },
  {
    name: 'Atelier Forma',
    purpose: 'Design Portfolio',
    audience: 'Creative directors & studios',
    vibe: 'Calm, editorial, gallery-grade restraint',
  },
  {
    name: 'Solstice',
    purpose: 'Wellness & Lifestyle',
    audience: 'Mindful urban professionals',
    vibe: 'Warm, tactile, grounded botanical calm',
  },
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const useDeckStore = create<DeckStore>((set, get) => ({
  currentStep: 1,
  maxVisitedStep: 1,
  projectName: 'NovaPay',
  purpose: 'Fintech Mobile App',
  audience: 'Freelancers & Gen Z',
  vibe: 'Trustworthy, high-contrast, effortlessly modern',
  colors: { ...DEFAULT_PALETTE },
  typography: {
    heading: 'Space Grotesk',
    body: 'Inter',
    mono: 'JetBrains Mono',
  },
  styles: ['Dark Cyber/Tech', 'Glassmorphism'],
  radius: 'rounded',
  shadow: 'soft',
  result: null,
  isGenerating: false,
  error: null,

  setStep: (step) =>
    set((state) => ({
      currentStep: step,
      maxVisitedStep: (Math.max(state.maxVisitedStep, step) as WizardStep),
    })),

  nextStep: () => {
    const current = get().currentStep;
    if (current < 5) {
      const next = (current + 1) as WizardStep;
      set((state) => ({
        currentStep: next,
        maxVisitedStep: (Math.max(state.maxVisitedStep, next) as WizardStep),
      }));
    }
  },

  prevStep: () => {
    const current = get().currentStep;
    if (current > 1) {
      set({ currentStep: (current - 1) as WizardStep });
    }
  },

  setProjectField: (field, value) => set({ [field]: value } as Partial<DesignDeckState>),

  selectPalette: (palette) => set({ colors: { ...palette } }),

  updateColorSlot: (slot, hex) =>
    set((state) => ({
      colors: {
        ...state.colors,
        id: state.colors.id.startsWith('custom-') ? state.colors.id : `custom-${state.colors.id}`,
        name: state.colors.name.includes('(Custom)') ? state.colors.name : `${state.colors.name} (Custom)`,
        [slot]: hex.toUpperCase(),
      },
    })),

  shufflePalette: () => {
    const currentId = get().colors.id;
    const pool = CURATED_PALETTES.filter((p) => p.id !== currentId);
    const chosen = pickRandom(pool);
    set({ colors: { ...chosen } });
  },

  setTypography: (category, fontName) =>
    set((state) => ({
      typography: {
        ...state.typography,
        [category]: fontName,
      },
    })),

  toggleStyle: (styleName) =>
    set((state) => {
      const exists = state.styles.includes(styleName);
      if (exists) {
        if (state.styles.length === 1) return state; // keep at least 1 selected
        return { styles: state.styles.filter((s) => s !== styleName) };
      }
      if (state.styles.length >= 2) {
        return { styles: [state.styles[1], styleName] };
      }
      return { styles: [...state.styles, styleName] };
    }),

  setRadius: (radius) => set({ radius }),
  setShadow: (shadow) => set({ shadow }),

  randomizeAll: () => {
    const project = pickRandom(SAMPLE_PROJECTS);
    const palette = pickRandom(CURATED_PALETTES);
    const heading = pickRandom(HEADING_FONTS).name;
    const body = pickRandom(BODY_FONTS).name;
    const mono = pickRandom(MONO_FONTS).name;
    const s1 = pickRandom(VISUAL_STYLES).name;
    const remainingStyles = VISUAL_STYLES.filter((s) => s.name !== s1);
    const styles = Math.random() > 0.3 ? [s1, pickRandom(remainingStyles).name] : [s1];
    const radius = pickRandom(RADIUS_OPTIONS).value;
    const shadow = pickRandom(SHADOW_OPTIONS).value;
    const purpose = Math.random() > 0.5 ? project.purpose : pickRandom(PURPOSE_PRESETS);

    set({
      projectName: project.name,
      purpose,
      audience: project.audience,
      vibe: project.vibe,
      colors: { ...palette },
      typography: { heading, body, mono },
      styles,
      radius,
      shadow,
      result: null,
      error: null,
    });
  },

  setGenerating: (val) => set({ isGenerating: val }),
  setResult: (result) => set({ result }),
  setError: (error) => set({ error }),
}));
