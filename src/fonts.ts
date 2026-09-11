/**
 * @toyo/design-system — Toyo Bunko web fonts via next/font (self-hosted, no CLS).
 *
 * Matches the official site: BIZ UDPMincho (明朝) + BIZ UDPGothic (ゴシック)
 * + EB Garamond (Latin). Each exposes a CSS variable that `theme.css` references.
 *
 * Usage (app/layout.tsx):
 *   import { fontVariables } from '@toyo/design-system/fonts'
 *   <html className={fontVariables}>
 *     <body className="font-sans">...</body>
 *   </html>
 *
 * Put `fontVariables` on <html>, not <body>. theme.css's @theme emits
 * `--font-sans: var(--font-biz-gothic), ...` on :root (= <html>). If the
 * --font-biz-* variables are only defined on <body>, they are undefined at
 * :root, the whole --font-sans declaration becomes invalid, and pages silently
 * fall back to Tailwind's default system font.
 *
 * `preload: false`: Google splits these Japanese faces into ~120 unicode-range
 * files per weight, and next/font would emit a <link rel="preload"> for nearly
 * all of them (~200 links / ~5.6 MB on every page). Without preload the
 * browser downloads only the ranges the rendered text actually uses.
 */
import { BIZ_UDPGothic, BIZ_UDPMincho, EB_Garamond } from 'next/font/google'

/** Gothic — default UI sans. CSS var: --font-biz-gothic */
export const bizGothic = BIZ_UDPGothic({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-biz-gothic',
})

/** Mincho — headings / prose. CSS var: --font-biz-mincho */
export const bizMincho = BIZ_UDPMincho({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-biz-mincho',
})

/** EB Garamond — Latin wordmark / numerals. CSS var: --font-eb-garamond */
export const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-eb-garamond',
})

/** Space-joined className applying all three font variables. Put it on <html>. */
export const fontVariables = `${bizGothic.variable} ${bizMincho.variable} ${ebGaramond.variable}`
