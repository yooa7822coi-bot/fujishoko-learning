/**
 * /articles/[slug] — 記事詳細ページ（クライアントサイドリダイレクト）
 *
 * 各記事の canonical URL へリダイレクトします。
 * - レビュー記事 → /products/{serviceSlug}
 * - その他の記事 → /{slug}（個別ページ）
 *
 * 注意: GitHub Pages 静的エクスポートでは server-side redirect() が
 * 使用できないため、ClientRedirect コンポーネントを使用しています。
 */

import { notFound } from 'next/navigation'
import { getArticleBySlug, getAllArticleSlugs } from '@/data/articles'
import { ClientRedirect } from '@/components/ClientRedirect'

interface PageProps {
  params: Promise<{ slug: string }>
}

/** ビルド時に静的生成するスラッグ一覧 */
export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }))
}

/** レビュースラッグ → 商品スラッグ のマッピング */
const REVIEW_TO_PRODUCT: Record<string, string> = {
  'surara-review': '/products/surara',
  'class-japan-review': '/products/class-japan',
  'ginga-review': '/products/ginga',
}

export default async function ArticleSlugPage({ params }: PageProps) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  // 存在しない記事 → 404
  if (!article) {
    notFound()
  }

  // リダイレクト先を決定
  const target = REVIEW_TO_PRODUCT[slug] ?? `/${slug}`

  // クライアントサイドリダイレクト（静的エクスポート対応）
  return <ClientRedirect to={target} />
}
