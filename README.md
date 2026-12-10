# @toyo/design-system

東洋文庫（Toyo Bunko）系プロジェクト共通のデザインシステム。配色・タイポグラフィ・
Tailwind v4 テーマを **唯一の正本（single source of truth）** として提供します。

公式サイト <https://toyo-bunko.or.jp/> のビジュアル定義（live CSS から抽出）を基準に
しています。

- **ブランド色**: `#76161b`（臙脂 / enji）
- **地色**: `#f5f0ed`（温かいクリーム）
- **フォント**: BIZ UDPMincho（明朝）/ BIZ UDPGothic（ゴシック）/ EB Garamond（欧文）

詳しい思想・使い方は [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) を参照。

## 中身

| パス | 役割 |
|---|---|
| `src/theme.css` | Tailwind v4 `@theme`。これを `@import` すれば `bg-brand` `text-enji-700` `bg-surface` `font-serif` などが使える |
| `src/a11y.css` | アクセシビリティ層（フォーカスリング / reduced-motion / `.sr-only` / `.skip-link`） |
| `src/components.css` | v0.2。目録・検索アプリの部品（`tb-*` クラス。頁見出し・帯・カード・表・絞り込み・バッジ・ヘッダー・フッター） |
| `src/color-scheme.ts` | v0.2。ライト／ダーク／OS に従う、の切り替え（描画前の初期化スクリプトとボタンの配線） |
| `src/tokens.ts` | 同じ値の TS エクスポート（CSS 外＝チャート / IIIF オーバーレイ / OG 画像生成用） |
| `src/fonts.ts` | `next/font` による Web フォント設定（CLS なし・self-host） |
| `DESIGN_SYSTEM.md` | 設計姿勢・トークン規約 |
| `COMPONENTS.md` | 公式デザインを採寸したコンポーネント実装カタログ |
| `ACCESSIBILITY.md` | アクセシビリティ方針（WCAG 2.1 AA・実測コントラスト） |
| `audits/` | 各 app の準拠監査レポート |

## 使い方（Next.js + Tailwind v4）

```css
/* app/globals.css */
@import 'tailwindcss';
@import '@toyo/design-system/theme.css';
@import '@toyo/design-system/a11y.css';
@import '@toyo/design-system/components.css'; /* v0.2: tb-* 部品 */
```

```tsx
// app/layout.tsx
import { fontVariables } from '@toyo/design-system/fonts'

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={fontVariables} suppressHydrationWarning>
      <body className="font-sans bg-surface text-ink">{children}</body>
    </html>
  )
}
```

> `fontVariables` は必ず `<html>` に付ける（`<body>` ではない）。`theme.css` の
> `--font-sans: var(--font-biz-gothic), …` は `:root`（= `<html>`）に書き出されるため、
> 変数が `<body>` にしか無いと `:root` では未定義になり、指定全体が無効になって
> Tailwind 既定のシステムフォントで表示されてしまう。
>
> `fonts.ts` は `preload: false` にしてある。BIZ UD は Google 側で 1 ウェイトあたり
> 約 120 の unicode-range ファイルに分割されており、既定の preload のままだと
> 全ページで約 200 本の `<link rel="preload">`（約 5.6 MB）が出てしまうため。

ユーティリティ例: `bg-brand` `hover:bg-brand-strong` `text-brand` `border-line`
`bg-surface` `bg-surface-raised` `text-ink` `text-ink-muted` `font-serif`（見出し用 明朝）
`font-display`（欧文 Garamond）。

## 配布（distribution）

**現状（Phase 1）**: このリポジトリが正本。consumer は git タグ参照で取り込む。

```jsonc
// 各 app の package.json
"dependencies": {
  "@toyo/design-system": "github:toyo-bunko/toyo-ui#v0.1.0"
}
```

> Tailwind v4 の class 検出: パッケージを `node_modules` から使う場合、`globals.css` に
> `@source "../node_modules/@toyo/design-system/src/**/*.{ts,tsx,css}";` を追加して
> パッケージ側で使われる class をスキャン対象に含めること。

**将来（Phase 2）**: consumer が増えたら GitHub Packages（private）+ changesets に昇格し、
semver で配布する。

## consumer

- `butten-library`（仏典デジタルライブラリ、試作）— v0.2 の最初の利用者。Astro 7 + Tailwind 4。
  `package.json` に `"@toyo/design-system": "file:../../../../toyo/toyo-ui"` を置き、
  `global.css` で `theme.css` `a11y.css` `components.css` を `@import` している（写しは持たない）。

- `morrison`（公開予定）— 参照実装。`apps/web/src/app/[locale]/globals.css` に Phase 1
  として本トークンをインライン展開済み（パッケージ化したら `@import` に置換）。
- `kanseki`（公開予定）— 適用予定。
