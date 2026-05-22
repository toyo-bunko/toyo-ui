/**
 * @toyo/design-system — Toyo Bunko web fonts via next/font (self-hosted, no CLS).
 *
 * Matches the official site: BIZ UDPMincho (明朝) + BIZ UDPGothic (ゴシック)
 * + EB Garamond (Latin). Each exposes a CSS variable that `theme.css` references.
 *
 * Usage (app/layout.tsx):
 *   import { fontVariables } from '@toyo/design-system/fonts'
 *   <body className={`${fontVariables} font-sans`}>...</body>
 */
import { BIZ_UDPGothic, BIZ_UDPMincho, EB_Garamond } from 'next/font/google'

/** Gothic — default UI sans. CSS var: --font-biz-gothic */
export const bizGothic = BIZ_UDPGothic({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-biz-gothic',
})

/** Mincho — headings / prose. CSS var: --font-biz-mincho */
export const bizMincho = BIZ_UDPMincho({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-biz-mincho',
})

/** EB Garamond — Latin wordmark / numerals. CSS var: --font-eb-garamond */
export const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-eb-garamond',
})

/** Space-joined className applying all three font variables to <body>. */
export const fontVariables = `${bizGothic.variable} ${bizMincho.variable} ${ebGaramond.variable}`
