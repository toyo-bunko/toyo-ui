# コンポーネントカタログ

公式サイト <https://toyo-bunko.or.jp/>（プロのデザイナーによる設計）の実 CSS を採寸し、
Tailwind v4 + 東洋文庫トークンへ翻訳したもの。**値は公式に忠実**。各項に
アクセシビリティ補足（→ [`ACCESSIBILITY.md`](./ACCESSIBILITY.md)）を付す。

採寸の前提:
- 公式 root は `font-size:62.5%`（**1rem = 10px**）。本書は px に換算済み（例: 1.6rem→16px）。
- 主ブレークポイント **992px**（PC / SP の境界）。公式 BP: 576 / 768 / 992 / 1200 / 1500。
- ブランド色 `brand`=`#76161b`、地色 `surface`=`#f5f0ed`。

> 凡例: 「公式値」は採寸した素の値、「推奨実装」はトークン化した Tailwind 例。

---

## v0.2: 目録・検索アプリの部品（`components.css` の `tb-*`）

v0.2 で、目録・検索アプリ（仏典デジタルライブラリ・kanseki・morrison など）に共通する部品を
**CSS クラス**として `src/components.css` に入れた。トークンだけを読むので、ダークモードは自動で切り替わる。
Tailwind が無い画面（Astro・素の HTML）でもそのまま使える。

```css
@import 'tailwindcss';
@import '@toyo/design-system/theme.css';
@import '@toyo/design-system/a11y.css';
@import '@toyo/design-system/components.css';
```

### 採寸（公式 `assets/css/styles.css`、2025 年版、root 62.5% を px に換算）

| 公式の部品 | PC / SP | 本 DS での扱い |
|---|---|---|
| 頁タイトル `.page-ttl h1` | 50px / 30px、中央、下に幅 500px・1px の臙脂の罫、上下余白 60/90px（SP 30/30） | `--text-page-title`（30→50px の clamp）、`.tb-page-title`（左揃え＋全幅の罫）、`.tb-page-header--center`（公式どおり中央） |
| 節見出し `.p-ttl h2` | 40px / 25px、中央、`max-width:500px` の 1px 罫、下余白 25/10px | `--text-section-title`、`.tb-section-title` |
| 英語の見出し語 `__en` | EB Garamond 24px / 18px、臙脂（分類ごとに差し色） | `--text-eyebrow`、`.tb-eyebrow` |
| 節の地 `.u-secBg` `.home-about` `.l-footer` | 白の頁に、全幅の `#f5f0ed` の帯を交互に置く。節の上下余白 150px（SP 35〜50px） | `--color-page`（白）/`--color-band`（クリーム）、`.tb-band`、`--spacing-section-lg`（50→150px）。アプリでは `--spacing-section`（48→96px） |
| 強調の面 `.lead__info` `.p-search__panelInner` | 臙脂のベタ面＋白文字。検索パネルは `padding 25px 40px`、角 `0 7px 0 0` | `.tb-hero`、`.tb-band--brand`、`--radius-panel: 7px` |
| リンクの塊 `.p-linkBlocks__item` | クリーム地、`padding 60px`、間隔 40px、影なし | `.tb-entry`（クリーム地、上辺 3px 臙脂、hover で臙脂ベタに反転） |
| 表 `.c-table` | `th` 地 `#5a5a5a`・白文字・`padding 10px`、`td padding 10px 20px`、16px、罫 `1px #000` | `.tb-table`（`--color-table-head`）。罫は `line` に弱め、偶数行をクリームにする（高密度の結果表のため） |
| フッター `.l-footer` `.p-ft__nav` | クリーム地、列見出しは左に 1px の臙脂の罫・20px、最下段は臙脂ベタに白の著作権表示 | `.tb-footer`、`.tb-footer__title`、`.tb-footer__bar` |
| ナビ `.p-gnav` | 白地、下辺 1px 臙脂、現在地は臙脂の文字 | `.tb-header`、`.tb-nav a[aria-current]`（下に 3px の臙脂の線も付ける） |
| 影 | **CSS 全体で `box-shadow` は 0 件** | カードに影を付けない。`--shadow-overlay` はダイアログ・ポップオーバー専用 |
| 角丸 | バッジ 50%、タブ `10px 10px 0 0`、検索パネル `0 7px 0 0` のみ | ボタン・カード・入力欄は角丸なし |
| コンテナ `.l-container` | 最大 1330px（`-md` 1080、`-sm` 1010）、左右 25px | `--container-page / content / narrow`、`--spacing-gutter`、`.tb-container` |

### メリハリの付け方（3 つの規則）

1. **地を交互にする。** 白の頁にクリームの帯（`.tb-band`）を挟む。画面でいちばん大事なもの
   （トップの検索、主たる操作）だけを臙脂のベタ（`.tb-hero` `.tb-btn`）にする。
2. **見出しは 3 段だけ。** 頁タイトル（`.tb-page-title` 30→50px）→ 節（`.tb-section-title` 25→40px、編集的な頁）
   または区画（`.tb-block-title` 20→24px、詳細頁）→ 小見出し（`.tb-subhead` 18px 臙脂）。
   英語の見出し語（`.tb-eyebrow`）を添えて、日英の対で格を出す（公式の型）。
3. **箱を重ねない。** 詳細頁の区画は枠で囲まず、全幅の 1px の臙脂の罫で区切る（`.tb-block`）。
   箱は、押せるもの（`.tb-entry` `.tb-record`）と要約（`.tb-summary`）だけに使う。

### 部品の一覧

| クラス | 用途 | 要点 |
|---|---|---|
| `.tb-container` (`--content` `--reading` `--wide`) | 版面の幅 | 1330 / 1080 / 720px / 全幅（検索画面） |
| `.tb-section` `.tb-band` `.tb-band--brand` | 節と帯 | 上下余白は `--spacing-section` |
| `.tb-page-header` `.tb-eyebrow` `.tb-page-title` `.tb-page-meta` | 頁の見出し | 見出し語（英）→ 題 → 罫 → 書誌の要点 |
| `.tb-section-head` `.tb-section-title` | 編集的な頁の節見出し | 公式 `.p-ttl` の中央揃え＋500px の罫 |
| `.tb-block` `.tb-block-title` `.tb-count` `.tb-subhead` `.tb-block-grid` | 詳細頁の区画 | 区画どうしの間は 40→64px。横に並べるときは `.tb-block-grid` |
| `.tb-hero` `.tb-hero--image` `.tb-hero__media` `.tb-hero__credit` | トップの導入 | 資料の画像の上に濃い臙脂の幕。白文字は両方の配色で 7:1 以上 |
| `.tb-search` | 主たる検索欄 | 臙脂の枠・下辺 9px・角 `0 0 7px 7px`（公式 `.p-search`） |
| `.tb-stats` `.tb-stat` | 件数 | 数字は EB Garamond |
| `.tb-btn` `--secondary` `--ghost` `--sm` `--lg` | ボタン | 高さ 44px 以上。主＝臙脂ベタ、副＝白地臙脂枠、ghost＝下線文字。臙脂の面の上では反転 |
| `.tb-entries` `.tb-entry` | 入口のカード | クリーム地。hover/focus で臙脂ベタに反転 |
| `.tb-records` `.tb-record` `.tb-record--media` `.tb-thumb` | 資料のカード | 左辺 3px 臙脂。画像つきは 4:3 の `.tb-thumb`、自前の画像が無ければ `.tb-thumb--placeholder`（字を 1 つ） |
| `.tb-figure` | 資料画像＋キャプション | IIIF で表示寸法だけを取る。`loading="lazy"`、`alt` 必須 |
| `.tb-summary` | 詳細頁の要点 2〜4 項 | クリームの升目 |
| `.tb-kv` `--narrow` | 項目名と値 | 項目名の列はクリーム。576px 未満で縦積み |
| `.tb-table-wrap` `--scroll` / `.tb-table` `--dense` `--sticky` `--quiet` / `.tb-table__group` `.tb-num` `.tb-sep` | データ表 | 見出し行は灰（公式）、まとめ見出しは臙脂、偶数行クリーム、hover は `brand-soft`。`--sticky` は `thead` を固定 |
| `.tb-toc` | 頁内目次 | 臙脂枠のピル。押すと臙脂ベタ |
| `.tb-breadcrumb` | パンくず | 区切りは臙脂の `/`、現在地は `aria-current` |
| `.tb-facet-bar` `.tb-facet` `.tb-facet__count` `.tb-panel` | 絞り込み | 閉＝灰枠、開＝臙脂ベタ（`aria-expanded`）、選択あり＝下に 3px の臙脂の線。パネルは上辺 3px 臙脂・角 `0 7px 0 0` |
| `.tb-chips` `.tb-chip` | 選択中の条件 | 臙脂枠のピル＋× |
| `.tb-results-bar` `.tb-results-count` | 件数と並べ替え | 件数を最大の数字に |
| `.tb-badge` `--museum` `--library` `--research` `--academia` `--brand` | 分類バッジ | 白文字。research は太字 |
| `.tb-role` `--base` `--coll` `--unc` `--absent` `--warn` | 底本・校本などの役割 | **底本＝青、校本＝赤の意味は全アプリで固定**。語を必ず書く |
| `.tb-tag` | 出典 DB などの中立のラベル | 灰の細枠 |
| `.tb-notice` `--warn` / `.tb-mark` | 注意書き・検索語の強調 | 左に 4px の線 |
| `.tb-input` `.tb-select` | 入力欄 | 枠は `line-strong`（3:1 以上） |
| `.tb-header` `.tb-brand` `.tb-nav` `.tb-scheme-toggle` | ヘッダー | 白地・下辺 1px 臙脂・高さ 72px。配色切替は右端 |
| `.tb-footer` `.tb-footer__cols` `.tb-footer__title` `.tb-footer__bar` | フッター | クリーム地・上辺 1px 臙脂・最下段は臙脂ベタ |

### 例: 詳細頁の骨組み

```html
<nav class="tb-breadcrumb" aria-label="パンくずリスト"><ol>…</ol></nav>
<header class="tb-page-header">
  <p class="tb-eyebrow">Witness · urenja/0001</p>
  <h1 class="tb-page-title">大般若波羅蜜多經六百卷</h1>
  <div class="tb-page-meta"><span>酉蓮社蔵 嘉興版大蔵経</span><span class="tb-tag">酉蓮社 DB</span></div>
  <div class="tb-actions mt-5"><a class="tb-btn" href="…">画像を開く</a><a class="tb-btn tb-btn--secondary" href="…">仏典の頁へ</a></div>
</header>
<div class="tb-summary">…</div>
<nav class="tb-toc" aria-label="頁内の目次">…</nav>
<section class="tb-block" id="basic">
  <h2 class="tb-block-title">書誌・所蔵<span class="tb-eyebrow ml-auto">Bibliography</span></h2>
  <dl class="tb-kv">…</dl>
</section>
```

### 例: 検索画面

主たる操作は検索欄（臙脂の枠と臙脂ベタのボタン）。絞り込みは副（灰の枠、開くと臙脂ベタ）。
件数は結果欄でいちばん大きな数字にする。結果表は `.tb-table--dense` で、`thead` を固定する
（縦にスクロールする包み `.tb-table-wrap--scroll` の中に置く。PC のみで、SP では頁ごと流す）。
検索画面・一覧画面には、トップのような大きな画像や節の余白を持ち込まない。

### 資料の画像（IIIF）

- 表示する寸法だけを IIIF の `region`/`size` で取る（例: `…/pct:3,3,87,93/!1600,1100/0/default.jpg`）
- 最初の画面に出るもの（トップの画像）以外は `loading="lazy"`
- `alt` には何の資料のどこか（所蔵・書名・冊・部分）を書く
- 使うのは、東洋文庫の IIIF 画像サーバ（`img.toyobunko-lab.jp`）で公開しているものに限る。
  他機関の画像は、各伝本の頁からリンクで参照する（二次利用の条件が機関ごとに異なるため）
- 将来 Mirador を埋め込むときは、ダークモードでは URL に `&theme=dark` を付ける（現行サイトと同じ）

---

## ボタン / CTA（`c-btn`）

公式値:
- 既定（filled）: `bg #76161b` / `text #fff` / 高さ `40px` / min-width `160px` / `font 16px` Gothic /
  hover `opacity .7` / transition `opacity .3s` / 角丸なし
- アウトライン（`-wt`）: `bg #fff` / `border 1px #76161b` / `text #76161b`
- サイズ: md 180 / lg 234 / xl 320×80（px）
- アイコン付き（`-zoom` `-site` `-pdf`）: 右側に白 SVG、外部リンクは site アイコン

推奨実装:
```tsx
// Primary
<button className="inline-flex h-11 min-w-40 items-center justify-center px-5
  bg-brand text-white font-sans text-base hover:bg-brand-strong
  focus-visible:outline-3 focus-visible:outline-offset-2 transition-colors">
  詳しく見る
</button>

// Outline
<a className="inline-flex h-11 min-w-40 items-center justify-center px-5
  border border-brand text-brand bg-surface-raised hover:bg-brand-soft transition-colors">
  外部サイト ↗
</a>
```
a11y: 公式は高さ40px。**タッチ標的は44px以上**を推奨（`h-11`=44px に引き上げ）。hover を
`opacity .7` でなく `bg-brand-strong` にしてコントラストを保つ。外部リンクは `↗`/アイコン＋
`aria-label`、`rel="noopener noreferrer"`。

---

## カテゴリラベル / バッジ（`c-cat`）

公式値: `border-radius 20–30px` / `padding 2px 10–20px` / `font 13–14px` / `text #fff` /
`white-space nowrap` / 分類で背景色を変える:

| 分類 | トークン | 色 | 白文字コントラスト |
|---|---|---|---|
| 博物館 | `bg-museum` | `#573b21` | 10.2:1 |
| 図書館 | `bg-library` | `#1e3c69` | 11.0:1 |
| 研究 | `bg-research` | `#827826` | **4.50:1（AA最低）** |
| アカデミア | `bg-academia` | `#1b6b63` | 6.3:1 |

```tsx
<span className="inline-block rounded-full px-3 py-0.5 text-sm text-white bg-library">
  図書館
</span>
// research は余裕がないので太字に
<span className="inline-block rounded-full px-3 py-0.5 text-sm font-bold text-white bg-research">
  研究
</span>
```
a11y: 色だけに依存せずラベル文言を必ず併記（公式も併記済み）。research バッジは太字で
コントラスト余裕を確保。

---

## カード（イベント等 `p-eventPost`）

公式値:
- 画像 `aspect-ratio 1/1`、プレースホルダ `bg #efefef`、`object-fit contain`、`mb 25px`
- カテゴリバッジを上部（gap 10px, mb 15px）
- タイトル `18px`、著者名 `16px`
- 情報欄 `border-top 1px #76161b` / `padding-top 13px`、日付 `14px`
- 終了状態（`-end`）: カード全体 `opacity .5` ＋「終了」バッジ（白地・`border 1px #76161b`・`text #76161b`）

```tsx
<article className="w-full">
  <div className="relative mb-6 aspect-square overflow-hidden bg-[#efefef]">
    <img className="h-full w-full object-contain" src="" alt="..." />
  </div>
  <div className="mb-4 flex flex-wrap gap-2.5">{/* badges */}</div>
  <h3 className="mb-1 font-serif text-lg">{title}</h3>
  <p className="mb-4 text-base text-ink-muted">{name}</p>
  <div className="border-t border-brand pt-3 text-sm text-ink-muted">{meta}</div>
</article>
```
a11y: 画像 `alt` 必須（装飾なら `alt=""`）。「終了」は色（opacity）だけでなくテキストで明示
（公式準拠）。カード全体リンクにする場合はタイトルを `<a>` にしカード全体は擬似リンク化。

---

## ニュース / お知らせ一覧（`home-info__list`）

公式値: 行 = `日付(EB Garamond, min-width 98px)` + `カテゴリバッジ(min-width 120px)` +
`タイトル(flex:1)`。hover でタイトルに下線。SP は縦積み。

```tsx
<li className="flex flex-wrap items-start gap-x-5 gap-y-2.5 border-b border-line py-4">
  <time className="font-display text-base text-ink-muted tabular-nums">2026.05.18</time>
  <span className="rounded-full px-3 py-0.5 text-sm text-white bg-library">図書館</span>
  <a className="flex-1 hover:underline">{title}</a>
</li>
```
a11y: 日付は `<time datetime="2026-05-18">`。リンクの判別は下線で（色のみに依存しない）。

---

## ページネーション（`wp-pagenavi` / `p-pageNav`）

公式値: 番号ボタン `30×30px` / `border 1px #000` / `font 16px`、現在ページ
`bg #76161b` / `text #fff`、前後は矢印（`scale(.6,1.3)`）。中央寄せ gap 8px。

```tsx
<nav aria-label="ページ送り" className="mt-20 flex flex-wrap justify-center gap-2">
  <a aria-current="page"
     className="flex h-8 w-8 items-center justify-center bg-brand text-white">2</a>
  <a className="flex h-8 w-8 items-center justify-center border border-ink
     hover:bg-brand-soft">3</a>
</nav>
```
a11y: `<nav aria-label>` でランドマーク化、現在ページに `aria-current="page"`。標的が小さい
ので SP では `h-10 w-10`(40px) 以上を推奨。

---

## タブ（`p-tab`）

公式値: ボタン帯 `border-bottom 2px #004bb4`、ボタン `bg rgba(175,175,175,.2)` /
`radius 20px 20px 0 0` / 高さ 70px(PC) 40px(SP) / `font 22px/16px` 600、
現在（`is-cr`）`bg #76161b` / `text #fff`。パネルは `is-active` で表示。

```tsx
<div role="tablist" className="flex gap-5 border-b-2 border-kon">
  <button role="tab" aria-selected="true"
    className="flex h-14 w-1/2 items-center justify-center rounded-t-2xl
    bg-brand text-white font-sans text-xl font-semibold">概要</button>
  <button role="tab" aria-selected="false"
    className="flex h-14 w-1/2 items-center justify-center rounded-t-2xl
    bg-black/10 text-ink font-sans text-xl font-semibold">詳細</button>
</div>
<div role="tabpanel">…</div>
```
a11y: WAI-ARIA tabs パターン（`role=tablist/tab/tabpanel`、矢印キー移動、`aria-selected`、
`aria-controls`/`id`）。`#004bb4` の帯はアクセントのみで情報を担わせない。

---

## フォーム入力（`p-form`）

公式値: `input/textarea/select` = `border 1px #000` / `padding 10px` / `radius 0` /
`font 16px`、textarea 高さ 225px(PC)/350px(SP)、select は自作の三角矢印。
ラベル `18px`、PC は label 29% の横並び。エラーは `border 1px #76161b` ＋ `text #76161b`。

```tsx
<div className="md:flex md:gap-2.5">
  <label htmlFor="q" className="pt-1.5 text-lg md:w-[29%]">キーワード</label>
  <input id="q" className="w-full border border-ink p-2.5 text-base rounded-none
    focus-visible:outline-3 focus-visible:outline-brand focus-visible:outline-offset-0" />
</div>
```
a11y: `<label htmlFor>` 必須。**エラーは色だけでなく**テキスト＋アイコン＋`aria-invalid`＋
`aria-describedby` で伝える（公式は色＋枠のみ→強化点）。フォーカスリングは a11y 層が付与。

---

## 検索ボックス（`p-search`）

公式値: 入力枠 `border 1px #76161b`・**下辺だけ 9px**・`radius 0 0 7px 7px`・`padding 20px 40px 10px`、
送信は右 30px の検索アイコン（26×26px、テキスト隠し）、タブ選択時 `bg #76161b`/`text #fff`。

```tsx
<form role="search" className="relative">
  <div className="rounded-b-md border border-b-[9px] border-brand px-10 pt-5 pb-2.5">
    <input className="w-full bg-transparent text-base" aria-label="蔵書を検索" />
  </div>
  <button type="submit" aria-label="検索"
    className="absolute right-7 top-1/2 h-6 w-6 -translate-y-1/2 …icon…" />
</form>
```
a11y: `role="search"` ランドマーク。アイコンのみボタンは `aria-label` 必須（公式の text-indent
隠しは視覚のみ→ARIA で補完）。

---

## パンくず（`page-ttl__bread`）

公式値: `flex`、項目 16px、区切り `i`/現在は `text #76161b`、リンクは下線・hover で消える。

```tsx
<nav aria-label="パンくずリスト">
  <ol className="flex flex-wrap items-center gap-2 text-base">
    <li><a className="text-brand underline hover:no-underline" href="/">ホーム</a></li>
    <li aria-hidden="true" className="text-brand">/</li>
    <li aria-current="page">資料詳細</li>
  </ol>
</nav>
```
a11y: `<nav aria-label>` + `<ol>`、現在地に `aria-current="page"`、区切り記号は `aria-hidden`。

---

## ヒーロー / キービジュアル（`home-kv`）

公式値: 画像高 768px(PC)/490px(SP)、`object-fit cover`。コピー枠
`bg rgba(118,22,27,.75)`（半透明の臙脂）、PC は **縦書き**（`writing-mode vertical-rl`,
`letter-spacing .2em`, `line-height 2`, `font 26px`）、SP は横書き。CTA は白地・臙脂文字。

```tsx
<section className="relative">
  <img className="block h-[490px] w-full object-cover lg:h-[768px]" alt="" />
  <div className="absolute inset-0 flex items-center justify-center lg:pt-[70px]">
    <div className="bg-brand/75 text-white px-10 py-8 lg:[writing-mode:vertical-rl]
      lg:tracking-[.2em] lg:leading-loose">{catchcopy}</div>
  </div>
</section>
```
a11y: 縦書きでも **DOM は論理順**に。背景画像は装飾なら `alt=""`。`bg-brand/75` 上の白文字は
高コントラスト（白/臙脂 11:1）。`prefers-reduced-motion` 時はスライダー自動送りを停止。

---

## アコーディオン（`is-open`）

公式値: `border 1px #76161b` / `padding 15px`、開で `bg #f5f0ed`、`transition height .3s`、
閉じ高 `4.5em`。→ ネイティブ `<details>/<summary>` 推奨。

```tsx
<details className="border border-brand open:bg-surface [&_summary]:cursor-pointer p-4">
  <summary className="font-serif">利用案内</summary>
  <div className="pt-3">…</div>
</details>
```
a11y: `<details>` はキーボード/SR 対応が標準。自作する場合は `aria-expanded` を厳守。

---

## モーダル（Remodal 由来）

公式値: overlay `rgba(43,46,56,.9)` `z 9999`、本体 `bg #fff` `max-w 700px` `padding 30px`
`z 10000`、開閉アニメ `.3s`、閉じる `28×28px` `color #95979c`、確定/取消 `#81c784`/`#e57373`。

a11y（強化）: ネイティブ `<dialog>` か focus-trap を使い、開時に**フォーカス移動**、
`Esc` で閉じる、背景に `inert`、`aria-modal="true"` + `aria-labelledby`。`prefers-reduced-motion`
でアニメ無効（a11y 層が対応）。確定/取消の緑/赤は**形状・文言でも区別**（色覚多様性）。

---

## 実装メモ

- 角丸は控えめ（バッジ/タブのみ大きめ）。影はほぼ無し＝紙的フラット。
- アイコンは公式は SVG 背景。React では `react-icons`/`lucide` ＋ `aria-hidden` 推奨。
- `is-cr` `is-open` `is-active` `is-show` 等の状態クラスは公式の慣習。React では state で管理し、
  ARIA 属性（`aria-selected`/`aria-expanded`/`aria-current`）を正に。
