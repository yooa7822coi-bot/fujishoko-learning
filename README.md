# 不登校の子におすすめ オンライン学習比較サイト

不登校・登校しぶりの小中学生向けオンライン学習サービス（すらら・クラスジャパン・家庭教師の銀河）を比較・紹介するアフィリエイトサイトです。

## プロジェクト概要

| 項目 | 内容 |
|---|---|
| サイト名 | 不登校の子におすすめ オンライン学習比較 |
| 本番URL | https://online-school-for-children.jp |
| 対象読者 | 不登校・登校しぶりの子を持つ保護者 |
| 掲載サービス | すらら / クラスジャパン小中学園 / 家庭教師の銀河 |
| 運営形態 | 個人アフィリエイトサイト |

## 使用技術

| カテゴリ | 技術 |
|---|---|
| Framework | Next.js 15 (App Router / SSG) |
| Language | TypeScript（strict モード） |
| Styling | Tailwind CSS v4 |
| Font | Noto Sans JP (Google Fonts) |
| Deployment | Vercel 推奨 |
| SEO | JSON-LD 構造化データ（Article / FAQPage / BreadcrumbList / ItemList / Review） |

## セットアップ方法

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで http://localhost:3000 を開いて確認します。

## 開発コマンド

```bash
npm run dev      # 開発サーバー起動（http://localhost:3000）
npm run build    # 本番ビルド（TypeScript型チェック含む）
npm run lint     # ESLint 実行
npm run start    # ビルド後の本番サーバー起動（ローカル確認用）
```

## ディレクトリ構成

```
fujishoko-learning/
├── app/                          # Next.js App Router ページ
│   ├── page.tsx                  # トップページ (/)
│   ├── ranking/page.tsx          # ランキング・比較ページ (/ranking)
│   ├── comparison/page.tsx       # 比較表ページ (/comparison)
│   ├── products/[slug]/page.tsx  # 商品詳細ページ (/products/surara など)
│   ├── [slug]/page.tsx           # 旧レビューURL (/surara-review など)
│   ├── articles/page.tsx         # 記事一覧ページ (/articles)
│   ├── articles/[slug]/page.tsx  # 記事詳細リダイレクト (/articles/[slug])
│   ├── category/[slug]/page.tsx  # カテゴリ別記事一覧 (/category/[slug])
│   ├── attendance-system/        # 出席扱い制度の解説記事
│   ├── high-school-exam/         # 不登校と高校受験記事
│   ├── adhd-learning/            # ADHD向け学習記事
│   ├── about/page.tsx            # 運営者情報・編集方針 (/about)
│   ├── privacy/page.tsx          # プライバシーポリシー (/privacy)
│   ├── disclaimer/page.tsx       # 免責事項 (/disclaimer)
│   ├── contact/page.tsx          # お問い合わせ (/contact)
│   ├── sitemap.ts                # sitemap.xml 自動生成
│   └── robots.ts                 # robots.txt 自動生成
│
├── components/                   # UIコンポーネント
│   ├── layout/
│   │   ├── Header.tsx            # サイトヘッダー（ナビ・アフィリエイト開示バー）
│   │   └── Footer.tsx            # フッター（サイトマップ・免責・プライバシー）
│   ├── sections/                 # トップページ各セクション
│   │   ├── HeroSection.tsx       # ファーストビュー
│   │   ├── TroubleSection.tsx    # 悩み共感
│   │   ├── AboutSection.tsx      # このサイトで分かること
│   │   ├── RankingSection.tsx    # ランキング
│   │   ├── ComparisonTable.tsx   # 比較表
│   │   ├── ServiceDetails.tsx    # サービス詳細
│   │   ├── FaqSection.tsx        # FAQ
│   │   ├── ArticlesSection.tsx   # 関連記事
│   │   └── CtaSection.tsx        # CTA（末尾）
│   ├── review/
│   │   ├── ReviewPage.tsx        # 商品詳細ページの本文テンプレート
│   │   └── FaqAccordion.tsx      # FAQ アコーディオン
│   ├── ranking/                  # ランキングページ専用コンポーネント
│   └── ui/                       # 汎用UIコンポーネント
│       ├── CtaButton.tsx         # アフィリエイトCTAボタン（rel=sponsored 付き）
│       ├── StickyCta.tsx         # モバイル固定CTA
│       └── Breadcrumb.tsx        # パンくずリスト
│
├── data/                         # データ一元管理（★ここを編集する）
│   ├── site.ts                   # サイト設定（URL・名前・OGP・更新日）
│   ├── products.ts               # 商品スラッグ管理（/products/ URL のマッピング）
│   ├── services.ts               # サービス詳細データ（料金・スコア・特徴）
│   ├── reviews.ts                # 商品レビューページデータ
│   ├── articles.ts               # 記事メタデータ
│   ├── categories.ts             # カテゴリ定義
│   └── faqs.ts                   # サイト共通FAQ
│
├── lib/
│   ├── affiliateLinks.ts         # ★ アフィリエイトURL・CTA文言の一元管理
│   └── structuredData.ts         # JSON-LD 生成ユーティリティ
│
├── types/                        # TypeScript 型定義
│   ├── service.ts                # ServiceId / CtaType
│   ├── review.ts                 # ServiceReview
│   ├── article.ts                # Article
│   ├── category.ts               # Category
│   └── faq.ts                    # Faq
│
└── public/
    └── images/og/default.webp    # OGP画像（1200×630px）★要配置
```

## 商品データの追加方法

### 新しいサービスを追加する手順

1. **`types/service.ts`** — `ServiceId` 型に新しい ID を追加

```ts
export type ServiceId = 'surara' | 'class-japan' | 'ginga' | '新しいサービスID'
```

2. **`data/services.ts`** — サービスデータを追加

```ts
export const services: Service[] = [
  // ...既存データ...
  {
    id: '新しいサービスID',
    rank: 4,
    name: 'サービス名',
    // ...
  }
]
```

3. **`data/reviews.ts`** — レビューページデータを追加

```ts
export const reviews: ServiceReview[] = [
  // ...既存データ...
  {
    serviceId: '新しいサービスID',
    slug: 'new-service-review',
    // ...
  }
]
```

4. **`data/products.ts`** — 商品スラッグマッピングを追加

```ts
export const PRODUCT_SLUGS = ['surara', 'class-japan', 'ginga', 'new-service'] as const

const SLUG_TO_REVIEW_SLUG = {
  // ...
  'new-service': 'new-service-review',
}
```

5. **`lib/affiliateLinks.ts`** — アフィリエイトURLを追加

```ts
const AFFILIATE_URLS = {
  // ...
  'new-service': { trial: '#url', document: '#url', contact: '#url' },
}
```

6. **`app/sitemap.ts`** は `getAllProductSlugs()` を自動参照するため変更不要です。

## 記事データの追加方法

### 新しい記事を追加する手順

1. **`data/articles.ts`** — 記事メタデータを追加

```ts
export const articles: Article[] = [
  // ...既存データ...
  {
    slug: '記事のスラッグ',
    title: '記事タイトル',
    description: 'meta description',
    publishedAt: '2025-06-01',
    updatedAt: '2025-06-01',
    category: 'カテゴリ名',
    categorySlug: 'solution',  // data/categories.ts の slug
    templateType: 'guide',
    tags: ['タグ1', 'タグ2'],
    readingTimeMin: 8,
  }
]
```

2. **`app/[記事スラッグ]/page.tsx`** — ページコンポーネントを作成

```tsx
export const metadata: Metadata = {
  title: '記事タイトル',
  description: 'meta description',
  alternates: { canonical: `${siteConfig.url}/記事スラッグ` },
}

export default function ArticlePage() {
  // 記事本文を実装
}
```

3. **`app/sitemap.ts`** — `ARTICLE_SLUGS` 配列に追加

```ts
const ARTICLE_SLUGS = [
  'attendance-system',
  'high-school-exam',
  'adhd-learning',
  '記事のスラッグ',  // ← 追加
]
```

### テンプレートページの参考

`/templates`（noindex）ページにテンプレートガイドがあります。  
`app/templates/page.tsx` で各テンプレートの構成を確認できます。

## アフィリエイトリンクの差し替え方法

**すべてのアフィリエイトURLは `lib/affiliateLinks.ts` の1箇所で管理しています。**

```ts
// lib/affiliateLinks.ts
const AFFILIATE_URLS: Record<ServiceId, Record<CtaType, string>> = {
  surara: {
    trial: 'https://ASPで発行したすらら無料体験URL',    // ← ここを差し替え
    document: 'https://ASPで発行したすらら資料請求URL',
    contact: 'https://ASPで発行したすらら問い合わせURL',
  },
  'class-japan': {
    trial: 'https://ASPで発行したクラスジャパンURL',
    document: 'https://...',
    contact: 'https://...',
  },
  ginga: {
    trial: 'https://ASPで発行した銀河URL',
    document: 'https://...',
    contact: 'https://...',
  },
}
```

URLを差し替えるだけで、サイト全体のCTAリンクが一括更新されます。

### CTAボタンの種類（CtaType）

| type | 用途 |
|---|---|
| `trial` | 無料体験申し込みへのリンク |
| `document` | 資料請求へのリンク |
| `contact` | 無料相談申し込みへのリンク |

## SEO設定の変更方法

### サイト基本情報の変更

```ts
// data/site.ts
export const siteConfig = {
  name: 'サイト名',
  title: 'デフォルトタイトル（60文字以内推奨）',
  description: 'デフォルトdescription（120文字以内推奨）',
  url: 'https://your-domain.jp',     // ← 本番ドメインに変更
  ogImage: '/images/og/default.webp',
  lastConfirmedAt: '2025年5月',
  lastConfirmedDate: '2025-05-20',
}
```

### ページ別タイトル・descriptionの変更

各ページの `export const metadata: Metadata = { ... }` を直接編集します。

```tsx
// app/ranking/page.tsx
const PAGE_TITLE = 'ページタイトル（60文字以内）'
const PAGE_DESCRIPTION = 'description（120文字以内）'

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { ... },
}
```

### 構造化データの種類

| 型 | 使用ページ |
|---|---|
| `WebSite` | トップページ |
| `WebPage` | 全ページ |
| `ItemList` | ランキングページ |
| `FAQPage` | FAQ を含む全ページ |
| `Article` | 記事・レビューページ |
| `Review` | 商品レビューページ |
| `BreadcrumbList` | 全ページ（トップ除く） |

`lib/structuredData.ts` に各型のジェネレーター関数があります。

## デプロイ方法の例

### Vercel（推奨）

```bash
# Vercel CLI でデプロイ
npm i -g vercel
vercel --prod
```

または GitHub リポジトリを Vercel に接続してプッシュするだけで自動デプロイされます。

### デプロイ前チェックリスト

1. `data/site.ts` の `url` が本番ドメインになっているか確認
2. `lib/affiliateLinks.ts` のURLを ASP 発行URLに差し替え済みか確認
3. `public/images/og/default.webp`（1200×630px）が配置されているか確認
4. `app/contact/page.tsx` の `CONTACT_FORM_URL` を実際のURLに変更済みか確認
5. `npm run build` でエラー0を確認

```bash
npm run build  # エラー0であればデプロイOK
```

## 法令・コンプライアンス

| 要件 | 対応箇所 |
|---|---|
| アフィリエイト広告開示 | Header・Footer・各CTAボタン |
| 免責事項 | `/disclaimer`・Footer |
| プライバシーポリシー | `/privacy` |
| 運営者情報・編集方針 | `/about` |
| 口コミ出典明記 | `reviews.ts` の `source` フィールド・`reviewDisclaimer` |
| YMYL配慮 | `/disclaimer` で専門家への相談を促す注記あり |

## ライセンス

Private（個人利用のみ）
