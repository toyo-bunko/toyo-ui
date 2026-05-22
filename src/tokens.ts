/**
 * @toyo/design-system — design tokens as TypeScript values.
 *
 * Mirror of `theme.css`. Use these where you need token values outside CSS
 * (charts, canvas/IIIF overlays, email templates, Open Graph image generation,
 * config-driven theming). CSS consumers should prefer `theme.css`.
 */

/** 臙脂 (enji) brand ramp — anchored on the official #76161b. */
export const enji = {
  50: '#fbf2f2',
  100: '#f6e0e1',
  200: '#ecc1c3',
  300: '#db9598',
  400: '#c5666b',
  500: '#a83f45',
  600: '#8c2a2f',
  700: '#76161b', // brand DEFAULT (official)
  800: '#5f1216',
  900: '#4c1013',
  950: '#2d090b',
} as const

/**
 * Category accent colors (official taxonomy). Badges render white text on these;
 * WCAG contrast of white-on-accent is noted (see ACCESSIBILITY.md).
 * `research` is borderline (4.50:1) — render its badge text bold.
 */
export const accents = {
  museum: '#573b21', // 茶 cha    — 博物館   (white 10.2:1)
  library: '#1e3c69', // 紺 kon    — 図書館   (white 11.0:1)
  research: '#827826', // 古色 kosho — 研究     (white  4.50:1, AA min)
  academia: '#1b6b63', // 緑青 rokusho — アカデミア (white 6.3:1)
} as const

/** Semantic colors per color scheme. */
export const semantic = {
  light: {
    brand: enji[700],
    brandStrong: enji[800],
    brandSoft: enji[50],
    surface: '#f5f0ed',
    surfaceRaised: '#ffffff',
    surfaceSunken: '#ece4dd',
    ink: '#1a1714',
    inkMuted: '#5a5a5a',
    inkSubtle: '#8a857c',
    line: '#e0d8cf',
  },
  dark: {
    brand: enji[300],
    brandStrong: enji[200],
    brandSoft: enji[950],
    surface: '#1c1a18',
    surfaceRaised: '#26231f',
    surfaceSunken: '#15130f',
    ink: '#ece6df',
    inkMuted: '#b7b0a6',
    inkSubtle: '#8f8a82',
    line: '#3a342d',
  },
} as const

/** Font stacks. The leading next/font variables are filled in by `fonts.ts`. */
export const fontStacks = {
  /** Gothic — UI / data-dense screens. */
  sans: 'var(--font-biz-gothic), "BIZ UDPGothic", "Hiragino Kaku Gothic ProN", "Hiragino Sans", Meiryo, sans-serif',
  /** Mincho — headings / prose / brand. */
  serif:
    'var(--font-biz-mincho), "BIZ UDPMincho", "Hiragino Mincho ProN", "Yu Mincho", "游明朝", serif',
  /** EB Garamond — Latin wordmark, numerals. */
  display: 'var(--font-eb-garamond), "EB Garamond", "BIZ UDPMincho", serif',
} as const

/**
 * Responsive breakpoints — the official site's system. 992px is the primary
 * PC/SP threshold the designer worked to. Mirrors --breakpoint-* in theme.css.
 */
export const breakpoints = {
  sm: 576,
  md: 768,
  lg: 992, // primary PC/SP split
  xl: 1200,
  '2xl': 1500,
} as const

/**
 * Type scale (px), from the official site (root is 62.5% there, so their rem×10).
 * Tailwind's default text-* covers most; `display` is the 大見出し (40px).
 */
export const textScale = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  display: 40, // page titles / footer 大見出し
} as const

export const tokens = { enji, accents, semantic, fontStacks, breakpoints, textScale } as const
export default tokens
