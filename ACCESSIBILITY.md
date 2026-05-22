# アクセシビリティ方針

公式サイト <https://toyo-bunko.or.jp/> は**プロのデザイナーがアクセシビリティを重視して**
設計したと伝えられている。本デザインシステムはその意図を受け継ぎ、ブラウザ既定に頼って
いた箇所を明示的に強化する。

- **目標水準: WCAG 2.1 レベル AA**（主要画面は AAA を目指せる箇所は目指す）
- 適用は `@toyo/design-system/a11y.css` を `theme.css` と一緒に `@import` するだけで土台が入る。

```css
@import 'tailwindcss';
@import '@toyo/design-system/theme.css';
@import '@toyo/design-system/a11y.css';
```

---

## 1. 色のコントラスト（実測値）

WCAG 相対輝度で計算（通常テキスト AA = 4.5:1、大文字・太字 = 3:1）。

| 前景 / 背景 | 比 | 通常テキスト AA |
|---|---|---|
| brand `#76161b` / white | **11.05:1** | ◎ AAA |
| brand `#76161b` / cream `#f5f0ed` | **9.77:1** | ◎ AAA |
| white / brand（ボタン・現在ページ） | **11.05:1** | ◎ AAA |
| ink `#1a1714` / cream | **15.78:1** | ◎ AAA |
| ink-muted `#5a5a5a` / cream | **6.10:1** | ○ AA |
| white / museum `#573b21` | 10.23:1 | ◎ |
| white / library `#1e3c69` | 11.02:1 | ◎ |
| white / research `#827826` | **4.50:1** | △ AA ぎりぎり |
| white / academia `#1b6b63` | 6.31:1 | ○ |
| brand-dark `#db9598` / surface-dark `#1c1a18`（ダーク時リンク） | 7.24:1 | ◎ |
| white / surface-dark | 17.35:1 | ◎ |

**要注意**: `research`（古色 `#827826`）の白文字は **4.50:1 = AA 最低ちょうど**。バッジ文字は
**太字**にして大文字扱い（3:1）の余裕を持たせる。さらに下げたい場合は `#6f6620` 付近へ。

---

## 2. キーボード操作とフォーカス

- すべての操作要素に**可視フォーカスリング**（`a11y.css` が `:focus-visible` に brand 色 3px +
  offset 2px を付与）。公式はスライダー矢印にしか枠がなかった → 全面強化。
- フォーカス順序は DOM 論理順に一致させる（ヒーローの縦書きでも DOM は読み順）。
- カスタムウィジェット（タブ/アコーディオン/モーダル）は WAI-ARIA Authoring Practices に従う
  （矢印キー移動・`Esc`・focus trap・`aria-*`）。ネイティブ要素（`<details>` `<dialog>`）優先。

## 3. スキップリンク / ランドマーク

- `.skip-link`（`a11y.css`）を `<body>` 先頭に置く:
  ```html
  <a href="#main" class="skip-link">本文へスキップ</a>
  ...
  <main id="main" tabindex="-1">…</main>
  ```
- ランドマーク: `<header>` `<nav aria-label>` `<main>` `<footer>`、検索は `role="search"`。
  同種ナビが複数あるときは `aria-label` で区別。

## 4. モーション

- `a11y.css` が `prefers-reduced-motion: reduce` で transition/animation を実質無効化。
- 公式の `arrow-blink`（5s 無限）やスライダー自動送りは reduced-motion 時は止める。
- 自動再生カルーセルには一時停止手段を用意（WCAG 2.2.2）。

## 5. 文字サイズ・ズーム

- 基準 16px（`a11y.css` の `body{font-size:1rem}`）。公式の全体既定 13px は本文には小さい。
- 文字サイズは rem ベースでブラウザのズーム/拡大に追従。`px` 固定の本文を作らない。
- 400% ズーム / 320px 幅でも横スクロールが出ないこと（WCAG 1.4.10 Reflow）。

## 6. タッチ標的

- 操作標的は **44×44px 以上**を推奨（WCAG 2.5.8 AA は 24px だが余裕を持たせる）。
  公式のボタンは 40px、ページネーションは 30px → SP では拡大する（→ COMPONENTS.md）。

## 7. 色だけに依存しない

- カテゴリ/状態（終了・エラー・現在ページ）は**色＋テキスト/アイコン/形状**で二重化。
- リンクは下線で判別（本文リンクは公式どおり下線）。
- フォームエラーは色＋メッセージ＋`aria-invalid`＋`aria-describedby`。

## 8. 画像・メディア

- 内容を持つ画像に `alt`、装飾は `alt=""`。IIIF ビューア等は操作の代替テキスト/操作説明を。
- 動画には字幕、必要に応じ書き起こし。

## 9. 言語・国際化

- `<html lang>` を locale に同期（morrison は `lang={locale}`）。
- 日本語フォントは BIZ UD（Universal Design 書体）で判読性に配慮された設計。

## 10. ダーク / システム設定

- `prefers-color-scheme` を尊重（morrison は next-themes `system`）。ダーク時もトークンで
  コントラストを担保（上表参照）。

---

## チェックリスト（リリース前）

- [ ] 全操作要素にフォーカスリングが見える（キーボードのみで一周できる）
- [ ] スキップリンク → `<main id="main">` が機能
- [ ] ランドマーク（header/nav/main/footer, role=search）が揃っている
- [ ] コントラスト AA（research バッジは太字、ink-muted は本文最小に留める）
- [ ] 色以外でも状態が分かる（終了/エラー/現在地）
- [ ] 200%/400% ズームで破綻しない・320px で横スクロールなし
- [ ] `prefers-reduced-motion` でアニメが止まる
- [ ] フォーム: label 関連付け・エラーの ARIA・必須の明示
- [ ] 画像 alt、`<html lang>` 一致
- [ ] axe / Lighthouse / キーボード / スクリーンリーダ（VoiceOver）で実機確認

> 自動チェック（axe-core, Lighthouse a11y, `eslint-plugin-jsx-a11y`）は CI に組み込み可能。
> 必要なら別途セットアップ。
