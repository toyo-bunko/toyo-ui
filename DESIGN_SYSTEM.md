# 東洋文庫 デザインシステム

東洋文庫系プロジェクト（morrison / kanseki ほか）で一貫したビジュアルを保つための規約。
基準は公式サイト <https://toyo-bunko.or.jp/> の実 CSS から抽出した identity。

技術前提: **Tailwind CSS v4**（Next.js・Astro のどちらでも使う）。v0.2 からは、Tailwind を使わない画面でも
`components.css`（`tb-*` クラス）で同じ見た目を作れる。

関連ドキュメント:
- [`COMPONENTS.md`](./COMPONENTS.md) — 公式デザインを採寸したコンポーネント実装カタログ
- [`ACCESSIBILITY.md`](./ACCESSIBILITY.md) — アクセシビリティ方針（WCAG 2.1 AA・実測コントラスト）
- [`audits/`](./audits) — 各 app の準拠監査

---

## 0. 設計姿勢

1. **公式デザイン忠実**: 公式サイトはプロのデザイナーによる設計。配色・タイポ・余白・
   コンポーネントの寸法は**公式の実 CSS を採寸してそのまま反映**する（独自の創作を足さない）。
   採寸結果は `COMPONENTS.md` に集約。
2. **アクセシビリティ重視**: 公式が重視した a11y を引き継ぎ、ブラウザ既定頼みだった箇所
   （フォーカスリング・reduced-motion・本文サイズ）を明示的に強化。目標は **WCAG 2.1 AA**。
   方針は `ACCESSIBILITY.md`。両立しない時は「忠実」を基本にしつつ a11y 下限を割らない
   （例: 公式ボタン 40px → タッチ標的は 44px に引き上げ／research バッジは太字でコントラスト確保）。

---

## 1. ブランドの考え方

東洋文庫は東洋学の研究図書館。識別子は **臙脂（えんじ）× クリーム × 明朝主体** の
「伝統的・学術的・落ち着き」。けばけばしさを避け、余白・罫・活字で品位を出す。

- 主役は **臙脂 `#76161b`**。面で大量に使わず、リンク・見出し罫・小面積のアクセントに効かせる。
- 地は **クリーム `#f5f0ed`**。純白ではなく温かい紙色。
- 欧文・数字は **EB Garamond** で格を出す（公式の固有表現）。

---

## 2. カラー

### セマンティックトークン（推奨。これを使う）

| トークン | utility 例 | light | dark | 用途 |
|---|---|---|---|---|
| `brand` | `bg-brand` `text-brand` | `#76161b` | `#db9598` | リンク・主アクション・アクセント罫 |
| `brand-strong` | `hover:bg-brand-strong` | `#5f1216` | `#ecc1c3` | hover / 押下 |
| `brand-soft` | `bg-brand-soft` | `#fbf2f2` | `#2d090b` | 淡い背景・選択中バッジ |
| `surface` | `bg-surface` | `#f5f0ed` | `#1c1a18` | ページ地色 |
| `surface-raised` | `bg-surface-raised` | `#ffffff` | `#26231f` | カード・パネル |
| `surface-sunken` | `bg-surface-sunken` | `#ece4dd` | `#15130f` | well・交互行 |
| `ink` | `text-ink` | `#1a1714` | `#ece6df` | 本文 |
| `ink-muted` | `text-ink-muted` | `#5a5a5a` | `#b7b0a6` | 補助テキスト |
| `ink-subtle` | `text-ink-subtle` | `#6e695f` | `#a29c92` | キャプション（v0.2 で変更。旧 `#8a857c` は白地で 3.67:1 と AA 未満だった） |
| `line` | `border-line` | `#e0d8cf` | `#3a342d` | 罫・境界（飾りの罫。情報を担わせない） |
| `line-strong` | `border-line-strong` | `#8a857c` | `#6d665c` | 入力欄・操作部品の枠（3:1 以上） |
| `page` | `bg-page` | `#ffffff` | `#1c1a18` | **頁の地（v0.2）**。公式は白地 |
| `band` | `bg-band` | `#f5f0ed` | `#24201b` | 全幅の帯・フッター（v0.2） |
| `on-brand` | `text-on-brand` | `#ffffff` | `#1c1a18` | `bg-brand` の上の文字（v0.2）。ダークでは brand が淡いので暗い文字 |
| `mark` | `bg-mark` | `#fff1a8` | `#5c4d10` | 検索語の強調 |
| `table-head` / `on-table-head` | | `#5a5a5a` / 白 | `#3a342d` / `#ece6df` | 表の見出し行（公式 `.c-table th`） |
| `table-group` / `on-table-group` | | `#76161b` / 白 | `#4c1013` / `#ece6df` | 表のまとめ見出し行 |
| `info` `success` `danger` | | 紺 / 緑青 / 臙脂 | `#9db8e3` / `#7fc4b9` / `#db9598` | 状態（色だけで伝えない） |
| `warn-bg/fg/line` | | `#fdf3c4` / `#5c4400` / `#d9b84a` | `#3d3410` / `#f2df9a` / `#7a6a26` | 注意（「要確認」「食い違い」など） |
| `role-{base,coll,unc,absent}-{bg,fg,line}` | | 青 / 赤 / 紫 / 灰 | 同系の暗色 | 底本・校本・未校合・未収。**底本＝青・校本＝赤は全アプリで固定** |

`surface`（クリーム）は v0.1 の利用者のために残す。新しく作る画面は、頁の地に `page`、帯に `band` を使う。

ダークモードはトークンが自動で切替わる（`.dark` で CSS 変数を再定義）。
コンポーネント側に `dark:` を都度書かなくてよい。

### ダークモードの切り替え（v0.2: `color-scheme.ts`）

- 既定は OS の設定（`prefers-color-scheme`）に従い、OS 側の変更にもその場で追従する
- ヘッダーのボタン（`.tb-scheme-toggle`）で「自動 → ライト → ダーク → 自動」と巡回する。選択は `localStorage`（キー `tb-color-scheme`）に残す
- `<head>` の先頭に `colorSchemeInitScript` をインラインで置き、描画前に `<html>` へ `.dark` を付ける（ちらつき防止）
- ボタンの名前は「配色: ダーク（押すと「自動」に切り替えます）」のように、今の状態と押した結果を言う。3 状態なので `aria-pressed` は使わず、状態を文字でも表示する

```astro
---
import { colorSchemeInitScript } from '@toyo/design-system/color-scheme'
---
<head><script is:inline set:html={colorSchemeInitScript} /></head>
…
<script>
  import { bindColorSchemeToggle } from '@toyo/design-system/color-scheme'
  bindColorSchemeToggle(document.getElementById('scheme-toggle'))
</script>
```

Next.js では `<script dangerouslySetInnerHTML={{ __html: colorSchemeInitScript }} />` を `<head>` に置く
（next-themes を使っている morrison は、`attribute="class"` のままでよい。トークンは同じ `.dark` を見る）。
Mirador などを埋め込むときは、ダークでは `&theme=dark` を付ける。

### 臙脂ランプ（直接使う場合）

`enji-50 … enji-950`（`bg-enji-700` など）。anchor は `enji-700 = #76161b`。

### カテゴリ差し色（公式の分類タクソノミー）

公式はコンテンツ分類でバッジ背景色を変える。トークンは分類名（白文字前提）:

| 分類 | utility | 色 | 旧称 | 白文字 |
|---|---|---|---|---|
| 博物館 | `bg-museum` | `#573b21` | 茶 | 10.2:1 |
| 図書館 | `bg-library` | `#1e3c69` | 紺 | 11.0:1 |
| 研究 | `bg-research` | `#827826` | 古色 | **4.50:1（要太字）** |
| アカデミア | `bg-academia` | `#1b6b63` | 緑青 | 6.3:1 |

本文や主要 UI には使わない（分類バッジ専用）。`research` のみコントラスト余裕が無いため
バッジ文字は太字にする（→ `ACCESSIBILITY.md`）。

> **やってはいけない**: 任意の Tailwind 標準色（`amber-*` `blue-*` `gray-*` 等）を
> ブランド面に直接使う。必ずセマンティックトークン経由にする（差し替え一括・dark 自動のため）。

---

## 3. タイポグラフィ

| 役割 | フォント | utility | 使いどころ |
|---|---|---|---|
| UI / 本文（app画面） | BIZ UDPGothic | `font-sans`（既定） | 検索結果・フォーム・データ密度の高い画面 |
| 見出し / 文章ページ | BIZ UDPMincho | `font-serif` | h1–h3・About 等の editorial・引用 |
| 欧文 / 数字 / ワードマーク | EB Garamond | `font-display` | サイト英名・大きな数字 |

> 公式サイトは本文も明朝。ただし検索アプリのような**高密度画面の本文はゴシック**を既定にし、
> **見出しを明朝**にすることで「可読性」と「東洋文庫らしさ」を両立する（意図的な適応）。
> editorial 色の強いページ（About 等）は本文も `font-serif` にしてよい。

フォント読込は `@toyo/design-system/fonts`（`next/font`、self-host、CLS なし）を使う。
`<link>` 直書きはしない。

---

## 4. レイアウト / ブレークポイント / 型スケール

- ヘッダー高さ: `--header-height: 72px`（sticky offset の基準）。
- 角丸は付けない。公式で角丸があるのはバッジ（50%）・タブ（`10px 10px 0 0`）・検索パネル（`0 7px 0 0` = `--radius-panel`）だけ。
- **影は付けない**（公式 CSS の `box-shadow` は 0 件）。区切りは 1px の臙脂の罫とクリームの帯で作る。
  `--shadow-overlay` はダイアログとポップオーバーだけ、`--shadow-sticky` は固定ヘッダーの下辺だけに使う。

**v0.2 の階層トークン**（公式の PC/SP の値を `clamp()` でなめらかにつなぐ）:

| トークン | utility | SP → PC | 公式の対応 |
|---|---|---|---|
| `--text-page-title` | `text-page-title` | 30 → 50px | `.page-ttl h1` |
| `--text-section-title` | `text-section-title` | 25 → 40px | `.p-ttl h2` |
| `--text-block-title` | `text-block-title` | 20 → 24px | （アプリの詳細頁の区画） |
| `--text-eyebrow` | `text-eyebrow` | 16 → 24px | `__en`（EB Garamond） |
| `--text-lead` | `text-lead` | 18px / 行間 1.9 | 導入文 |
| `--spacing-section` | `py-section` | 48 → 96px | アプリの節 |
| `--spacing-section-lg` | `py-section-lg` | 50 → 150px | 公式トップの節 |
| `--spacing-block` / `--spacing-gutter` | `mt-block` / `px-gutter` | 40px / 25px | リンク塊の間隔 / `.l-container` の左右 |
| `--container-page/content/narrow/reading` | `max-w-page` など | 1330 / 1080 / 1010 / 720px | `.l-container` `-md` `-sm` |
- アイコンは `react-icons` / `lucide`。線は細め、装飾過多にしない。

**ブレークポイント（公式の応答設計）**: `sm 576 / md 768 / lg 992 / xl 1200 / 2xl 1500`(px)。
**992px が PC/SP の主境界**（デザイナーが基準にした BP）。theme.css の `--breakpoint-*` で定義。

**型スケール**: 公式 root は 62.5%（1rem=10px）。本 DS は **16px 基準**に標準化（a11y）。
採寸値は px 換算で Tailwind の `text-*` に対応（`sm 14 / base 16 / lg 18 / xl 20 / 2xl 24 / 3xl 30`）。
公式の大見出し 40px は `text-display`（`--text-display`）として追加。見出しは `font-serif`(明朝)。

---

## 5. 適用チェックリスト（各 app の準拠判定）

- [ ] `globals.css` が `@toyo/design-system/theme.css` を取り込んでいる（または同一トークンを展開）
- [ ] フォントが BIZ UDPGothic / BIZ UDPMincho / EB Garamond（`@toyo/design-system/fonts`）
- [ ] 頁の地 `bg-page`、帯 `bg-band`、本文 `text-ink`（v0.1 の `bg-surface` 全面塗りは帯に置き換える）
- [ ] 部品は `components.css` の `tb-*` を使う（同じ見た目を各アプリで作り直さない）
- [ ] ダークモードの切り替えボタンがあり、既定は OS に従う（`color-scheme.ts`）
- [ ] アクセント・リンクが `brand` 系（標準 `amber-*`/`blue-*` 直書きが残っていない）
- [ ] ダークモードがトークンで動作（個別 `dark:` 色の散在がない）
- [ ] 見出しが `font-serif`（明朝）
- [ ] カテゴリ差し色は taxonomy のみ

監査記録は `audits/<app>.md` に残す。

---

## 6. 移行フェーズ

- **v0.2（2026-12）**: 頁の地を白＋クリームの帯に改め、階層・余白・状態・役割（底本／校本）のトークンと、
  `components.css`（`tb-*`）、`color-scheme.ts` を追加。最初の利用者は仏典デジタルライブラリの試作
  （`file:` 依存で取り込み）。`ink-subtle` を AA を満たす値に変更。

- **Phase 1（現在）**: トークンを正本化し、morrison を参照実装として配色・フォント適用。
  既存 shared-ui コンポーネントの `amber-*` は、theme で amber ランプを臙脂ランプへ
  **ブリッジ（再マップ）**して即時にブランド反映（コンポーネント改修なし）。
- **Phase 2**: shared-ui コンポーネントを `brand-*` セマンティック utility へ書き換え、
  amber ブリッジを撤去。`@toyo/design-system` をパッケージ依存（git→GitHub Packages）化し、
  morrison / kanseki が `@import` で共有。
