/**
 * Vastraa Thoonikadai — brand theme.
 *
 * Extends the neutral theme and re-tones it: warm ivory surfaces, madder-red
 * accent, turmeric highlights, and a serif display face for headings.
 * Build with: npx @astryxdesign/cli@0.7.26 theme build src/themes/thooni/thooniTheme.ts
 */

import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

export const thooniTheme = defineTheme({
  name: 'thooni',
  extends: neutralTheme,

  color: {accent: '#9E2B25', neutralStyle: 'warm', contrast: 'standard'},

  typography: {
    scale: {base: 17, ratio: 1.25},
    body: {
      family: 'Inter',
      fallbacks: '-apple-system, system-ui, "Segoe UI", sans-serif',
    },
    heading: {
      family: 'Fraunces',
      fallbacks: 'Georgia, "Times New Roman", serif',
      weight: 'semibold',
      weights: {1: 'bold', 2: 'bold'},
    },
    code: {family: 'Geist Mono', fallbacks: '"SF Mono", ui-monospace, monospace'},
  },

  radius: {base: 6, multiplier: 1.4},

  motion: {fast: 200, medium: 480, slow: 1100, ratio: 0.8},

  tokens: {
    '--color-accent': ['#9E2B25', '#E8837B'],
    '--color-on-accent': ['#FFF8F2', '#2A0A08'],
    '--color-background-body': ['#FAF4E8', '#12100D'],
    '--color-background-surface': ['#FFFCF5', '#1B1712'],
    '--color-background-muted': ['#F2E9D8', '#221D17'],
    '--focus-outline-color': 'var(--color-accent)',
    '--shadow-low': '0 1px 2px light-dark(#3A2A1A1F, #00000066)',
    '--shadow-med': '0 12px 32px light-dark(#3A2A1A1F, #00000080)',
  },

  /** Brand-only roles the page reads. Theme-owned, never :root overrides. */
  localTokens: {
    '--brand-ivory': '#FAF4E8',
    '--brand-ecru': '#EFE4CE',
    '--brand-ink': '#1E1813',
    '--brand-madder': '#9E2B25',
    '--brand-madder-soft': '#C4574E',
    '--brand-turmeric': '#C9871F',
    '--brand-indigo': '#1F3A5F',
    '--brand-sage': '#6B7F63',
    '--brand-brass': '#B08A4B',
  },

  components: {
    button: {
      base: {
        borderRadius: 'var(--radius-full)',
        fontWeight: 'var(--font-weight-semibold)',
        letterSpacing: '0.01em',
      },
    },
    card: {
      base: {
        borderRadius: 'var(--radius-container)',
        padding: 'var(--spacing-6)',
      },
    },
    heading: {
      base: {letterSpacing: '-0.02em'},
    },
  },

  adaptations: {
    widthBreakpoints: {sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536},
    rules: [
      {
        when: {pointer: 'coarse'},
        value: {
          tokens: {
            '--size-element-sm': '38px',
            '--size-element-md': '44px',
            '--size-element-lg': '50px',
          },
        },
      },
    ],
  },
});
