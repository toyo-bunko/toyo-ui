/**
 * @toyo/design-system — light / dark / follow-OS switch.
 *
 * theme.css recolours everything under `.dark` on <html>. This module decides
 * when that class is set:
 *   - default: follow the OS (prefers-color-scheme), live;
 *   - a header button cycles  follow OS → light → dark → follow OS;
 *   - the choice is kept in localStorage under STORAGE_KEY.
 *
 * Put `colorSchemeInitScript` inline in <head> (before any stylesheet paints)
 * so the page never flashes the wrong scheme, then call
 * `bindColorSchemeToggle(button)` once the DOM exists.
 *
 *   Astro:  <script is:inline set:html={colorSchemeInitScript} />
 *   Next:   <script dangerouslySetInnerHTML={{ __html: colorSchemeInitScript }} />
 */

export const STORAGE_KEY = 'tb-color-scheme'
export type SchemePref = 'system' | 'light' | 'dark'

/** Inline, dependency-free; keep it tiny (runs before first paint). */
export const colorSchemeInitScript = `(function(){try{var p=localStorage.getItem('${STORAGE_KEY}');if(p!=='light'&&p!=='dark')p='system';var d=p==='dark'||(p==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';r.dataset.colorScheme=p}catch(e){}})()`

export const SCHEME_LABEL: Record<SchemePref, string> = { system: '自動', light: 'ライト', dark: 'ダーク' }
const NEXT: Record<SchemePref, SchemePref> = { system: 'light', light: 'dark', dark: 'system' }

export function getPref(): SchemePref {
  try {
    const p = localStorage.getItem(STORAGE_KEY)
    return p === 'light' || p === 'dark' ? p : 'system'
  } catch {
    return 'system'
  }
}

export function applyPref(p: SchemePref) {
  const dark = p === 'dark' || (p === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
  const root = document.documentElement
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  root.dataset.colorScheme = p
  try {
    if (p === 'system') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, p)
  } catch {
    /* private mode: the choice lasts for this page only */
  }
}

/**
 * Wire a <button class="tb-scheme-toggle"> that contains an element with
 * [data-scheme-label]. The button's accessible name states the current
 * setting and what a press does (a 3-state switch, so no aria-pressed).
 */
export function bindColorSchemeToggle(button: HTMLButtonElement, labels = SCHEME_LABEL) {
  const render = (p: SchemePref) => {
    const label = button.querySelector('[data-scheme-label]')
    if (label) label.textContent = labels[p]
    button.dataset.scheme = p
    button.setAttribute('aria-label', `配色: ${labels[p]}（押すと「${labels[NEXT[p]]}」に切り替えます）`)
  }
  render(getPref())
  button.addEventListener('click', () => {
    const p = NEXT[getPref()]
    applyPref(p)
    render(p)
  })
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getPref() === 'system') applyPref('system')
  })
}
