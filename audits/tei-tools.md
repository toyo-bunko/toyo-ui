# 準拠監査: tei-tools

- 対象: `/Users/nakamura/git/toyo/tei/tei-tools`
- 監査日: 2026-05-22
- 判定: **❌ 非準拠（別系統）**

## 概要

tei-tools は他の toyo 配下アプリと**技術スタックが根本的に異なる**。デザインシステムの
前提（Next.js + Tailwind v4）に乗っておらず、配色・フォントも独自。方向性（明朝寄り・
温かい地色）は近いが、トークン・実装方式は別物。

| 観点 | デザインシステム標準 | tei-tools の現状 | 準拠 |
|---|---|---|---|
| フレームワーク | Next.js App Router | 静的 HTML + vanilla JS（ビルドなし） | ❌ |
| スタイル | Tailwind v4 `@theme` | 素の CSS（`docs/style.css` 40KB, CSS変数） | ❌ |
| ブランド色 | 臙脂 `#76161b` | スレート `#2c3e50` + サドルブラウン `#8b4513` | ❌ |
| 地色 | クリーム `#f5f0ed` | クリーム `#faf8f4` / `#f3ede4` | △ 近いが別値 |
| 本文フォント | BIZ UDPMincho | Noto Serif JP | △ 明朝系で方向性◎・指定外 |
| UIフォント | BIZ UDPGothic | Noto Sans JP | △ ゴシック系・指定外 |
| 欧文 | EB Garamond | （指定なし） | ❌ |
| ダークモード | トークン自動切替 | `.dark` クラス + CSS変数（独自実装） | △ 仕組みは別だが存在 |
| ヘッダー/フッター | 共通規約 | 独自（スレートのグラデーション帯） | ❌ |

詳細な現状値（参考）:

- header/footer: `linear-gradient(135deg, #2c3e50, #34495e)`、sticky、白文字
- accent: `#8b4513`（saddle brown, light `#a0522d`, wash `#f4ece2`）
- text: `#2d2a26` / muted `#5a554e` / subtle `#8a857c`
- border: `#ddd6cc`、card `#ffffff`
- dark: bg `#1c1c1e`、accent `#d49a63`

## なぜ非準拠か（要点）

1. **Tailwind を一切使っていない**ため、`@theme` トークンがそのままでは効かない。
2. **配色が臙脂ではない**。スレート×ブラウンは tei-tools 独自で、東洋文庫ブランドと不一致。
3. **静的 HTML/vanilla JS** のため、共通の React コンポーネント／フォント設定（`next/font`）を
   共有できない。

## 準拠させるには（選択肢）

優先度順。tei-tools は「ツール集」で公開アプリ群とは性格が違うため、フル移行は必須ではない。

### A. 最小（推奨・低コスト）— CSS変数だけブランドに合わせる
`docs/style.css` の `:root` を東洋文庫トークンへ寄せる。実装方式（素CSS）は維持。
```css
:root {
  --primary: #2b2e38;      /* footer/header の暗色（東洋文庫の #2b2e38 に寄せる） */
  --accent:  #76161b;      /* saddle brown → 臙脂 */
  --accent-light: #8c2a2f;
  --accent-fill:  #76161b;
  --accent-wash:  #fbf2f2;
  --bg:   #f5f0ed;          /* faf8f4 → 公式クリーム */
  --bg-alt: #ece4dd;
  --border: #e0d8cf;
  --font-serif: "BIZ UDPMincho","Hiragino Mincho ProN","Yu Mincho",serif;
  --font-sans:  "BIZ UDPGothic","Hiragino Kaku Gothic ProN","Hiragino Sans",Meiryo,sans-serif;
}
```
さらに Google Fonts の link を BIZ UDPMincho / BIZ UDPGothic / EB Garamond に差し替える。
→ 見た目だけブランド準拠。工数: 小。

### B. 中（トークンを共有）
`@toyo/design-system/tokens` のビルド出力（CSS変数版）を生成して取り込み、値の二重管理を解消。
→ 値の正本化。工数: 中。

### C. フル（実装を標準化）
HTML/vanilla JS → Next.js + Tailwind へ移植。共通コンポーネント・フォントを共有。
→ 完全準拠だがフロント全面書き換え。工数: 大。tei-tools の性格上、優先度は低い。

## 結論

**「則っていない」**。ただし tei-tools は公開アプリ群（morrison/kanseki）とは役割が異なる
ツールサイトなので、まずは **選択肢 A（CSS変数＋フォントをブランドに合わせる）** で
ビジュアルだけ揃えれば実用上は十分。フル移行（C）は必要になった時点で検討。
