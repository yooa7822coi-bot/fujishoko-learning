/**
 * /articles/[slug] — 記事詳細ページ（リダイレクト）
 *
 * 各記事の canonical URL へ 301 リダイレクトします。
 * - レビュー記事 → /products/{serviceSlug}
 * - その他の記事 → /{slug}（個別ページ）
 *
 * これにより /articles/{slug} というURLでも記事にアクセス可能になります。
 */

import { redirect, notFound } from 'next/navigation'
import { getArticleBySlug, getAllArticleSlugs } from '@/data/articles'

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

  // レビュー記事 → /products/{serviceSlug} へリダイレクト
  if (REVIEW_TO_PRODUCT[slug]) {
    redirect(REVIEW_TO_PRODUCT[slug])
  }

  // その他の記事 → /{slug} の個別ページへリダイレクト
  redirect(`/${slug}`)
}
