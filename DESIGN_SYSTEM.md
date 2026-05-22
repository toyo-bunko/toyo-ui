# 東洋文庫 デザインシステム

東洋文庫系プロジェクト（morrison / kanseki ほか）で一貫したビジュアルを保つための規約。
基準は公式サイト <https://toyo-bunko.or.jp/> の実 CSS から抽出した identity。

技術前提: **Next.js (App Router) + Tailwind CSS v4 + React 19**（toyo 配下の de facto 標準）。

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
| `ink-subtle` | `text-ink-subtle` | `#8a857c` | `#8f8a82` | キャプション |
| `line` | `border-line` | `#e0d8cf` | `#3a342d` | 罫・境界 |

ダークモードはトークンが自動で切替わる（`.dark` で CSS 変数を再定義）。
コンポーネント側に `dark:` を都度書かなくてよい。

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
- 角丸は控えめ（`rounded` / `rounded-md`）。図書・活字の硬質感を保つ。
- 影は薄く（`shadow-sm` 程度）。フラットで紙的に。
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
- [ ] 地色 `bg-surface`、本文 `text-ink`
- [ ] アクセント・リンクが `brand` 系（標準 `amber-*`/`blue-*` 直書きが残っていない）
- [ ] ダークモードがトークンで動作（個別 `dark:` 色の散在がない）
- [ ] 見出しが `font-serif`（明朝）
- [ ] カテゴリ差し色は taxonomy のみ

監査記録は `audits/<app>.md` に残す。

---

## 6. 移行フェーズ

- **Phase 1（現在）**: トークンを正本化し、morrison を参照実装として配色・フォント適用。
  既存 shared-ui コンポーネントの `amber-*` は、theme で amber ランプを臙脂ランプへ
  **ブリッジ（再マップ）**して即時にブランド反映（コンポーネント改修なし）。
- **Phase 2**: shared-ui コンポーネントを `brand-*` セマンティック utility へ書き換え、
  amber ブリッジを撤去。`@toyo/design-system` をパッケージ依存（git→GitHub Packages）化し、
  morrison / kanseki が `@import` で共有。
