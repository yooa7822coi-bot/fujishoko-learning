# 不登校の子におすすめ オンライン学習比較サイト

不登校・登校しぶりの小中学生向けオンライン学習サービス比較サイトです。

## 技術スタック

- **Framework**: Next.js 15 (App Router / SSG)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v3
- **Deployment**: Vercel 推奨

## ページ構成

| ルート | 内容 |
|---|---|
| `/` | トップページ（ランキング・比較・FAQ） |
| `/ranking` | おすすめランキング |
| `/comparison` | 3サービス比較 |
| `/surara-review` | すらら 詳細レビュー |
| `/class-japan-review` | クラスジャパン 詳細レビュー |
| `/ginga-review` | 家庭教師の銀河 詳細レビュー |
| `/attendance-system` | 出席扱い制度の解説 |
| `/high-school-exam` | 不登校と高校受験 |
| `/adhd-learning` | ADHD向け学習サービス |
| `/category/[slug]` | カテゴリ別記事一覧（10カテゴリ） |
| `/sitemap.xml` | サイトマップ |
| `/robots.txt` | robots.txt |

## 開発

```bash
npm install
npm run dev       # 開発サーバー起動
npm run build     # 本番ビルド
npm run lint      # ESLint 実行
```

## デプロイ前チェック

1. `data/site.ts` の `url` が本番ドメインになっているか確認
2. `lib/affiliateLinks.ts` のアフィリエイトURLを ASP 発行URLに差し替え
3. `public/images/og/default.webp` に OGP 画像（1200×630px）を配置
4. `npm run build` でエラー0を確認

## アフィリエイトリンクの差し替え

```ts
// lib/affiliateLinks.ts
const AFFILIATE_URLS = {
  surara: {
    trial: 'https://ASPで発行したURL',
    document: 'https://...',
    contact: 'https://...',
  },
  // ...
}
```

## 記事の追加方法

1. `data/articles.ts` にエントリを追加（`categorySlug` + `templateType` を必ず設定）
2. `app/[記事slug]/page.tsx` を作成
3. `app/sitemap.ts` に URL を追加
4. テンプレートガイドは `/templates`（noindex）を参照

## ライセンス

Private
