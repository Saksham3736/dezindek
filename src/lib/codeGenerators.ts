import { getRadiusSpec, getShadowSpec } from '@/data/styles';
import { getFontFamilyCss } from '@/data/fonts';
import { pickReadableText } from '@/lib/contrast';
import type { GenerateDeckPayload } from '@/types/deck';

function slugifyName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'dezindek'
  );
}

export function generateCssVariables(spec: GenerateDeckPayload): string {
  const radius = getRadiusSpec(spec.radius);
  const shadow = getShadowSpec(spec.shadow);
  const slug = slugifyName(spec.projectName);
  const onPrimary = pickReadableText(spec.colors.primary);
  const onNeutral = pickReadableText(spec.colors.neutral);

  return `/* DEZINDEK Tokens — ${spec.projectName} (${spec.purpose}) */
:root {
  /* Core Palette */
  --${slug}-primary: ${spec.colors.primary};
  --${slug}-secondary: ${spec.colors.secondary};
  --${slug}-accent: ${spec.colors.accent};
  --${slug}-neutral: ${spec.colors.neutral};

  /* Accessible Contrast Ink */
  --${slug}-on-primary: ${onPrimary};
  --${slug}-on-neutral: ${onNeutral};

  /* Typography */
  --font-heading: ${getFontFamilyCss(spec.typography.heading, 'heading')};
  --font-body: ${getFontFamilyCss(spec.typography.body, 'body')};
  --font-mono: ${getFontFamilyCss(spec.typography.mono, 'mono')};

  /* Shape & Elevation */
  --radius-brand: ${radius.cssValue};
  --shadow-brand: ${shadow.cssValue};
}

/* Example usage */
body {
  background-color: var(--${slug}-neutral);
  color: var(--${slug}-on-neutral);
  font-family: var(--font-body);
}

h1, h2, h3 {
  font-family: var(--font-heading);
}

code, pre, .label-mono {
  font-family: var(--font-mono);
}

.btn-primary {
  background-color: var(--${slug}-primary);
  color: var(--${slug}-on-primary);
  border-radius: var(--radius-brand);
  box-shadow: var(--shadow-brand);
}`;
}

export function generateTailwindConfig(spec: GenerateDeckPayload): string {
  const radius = getRadiusSpec(spec.radius);
  const shadow = getShadowSpec(spec.shadow);
  const headingCss = getFontFamilyCss(spec.typography.heading, 'heading');
  const bodyCss = getFontFamilyCss(spec.typography.body, 'body');
  const monoCss = getFontFamilyCss(spec.typography.mono, 'mono');

  return `// tailwind.config.ts — ${spec.projectName}
import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "${spec.colors.primary}",
          secondary: "${spec.colors.secondary}",
          accent: "${spec.colors.accent}",
          neutral: "${spec.colors.neutral}",
        },
      },
      fontFamily: {
        heading: [${headingCss.split(',').map((s) => `"${s.trim().replace(/^"|"$/g, '')}"`).join(', ')}],
        body: [${bodyCss.split(',').map((s) => `"${s.trim().replace(/^"|"$/g, '')}"`).join(', ')}],
        mono: [${monoCss.split(',').map((s) => `"${s.trim().replace(/^"|"$/g, '')}"`).join(', ')}],
      },
      borderRadius: {
        brand: "${radius.tailwind}",
      },
      boxShadow: {
        brand: "${shadow.cssValue}",
      },
    },
  },
};

export default config;`;
}
