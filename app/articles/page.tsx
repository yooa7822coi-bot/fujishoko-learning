/**
 * /articles — 記事一覧ページ
 *
 * data/articles.ts の全記事をカテゴリ別に表示します。
 * 各記事の canonical URL へリンクします。
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { articles } from '@/data/articles'
import { categories } from '@/data/categories'
import { siteConfig } from '@/data/site'
import { generateBreadcrumbJsonLd, generateWebPageJsonLd } from '@/lib/structuredData'

export const metadata: Metadata = {
  title: '記事一覧｜不登校の子向けオンライン学習比較',
  description:
    '不登校・登校しぶりの子どもの学習に関する記事一覧。出席扱い制度・高校受験・ADHD・サービスレビューなど、保護者の疑問に答える記事をカテゴリ別にまとめています。',
  alternates: {
    canonical: `${siteConfig.url}/articles`,
  },
  openGraph: {
    title: '記事一覧｜不登校の子向けオンライン学習比較',
    description:
      '不登校の子どもの学習に関する記事一覧。制度解説・サービスレビュー・選び方ガイドなどをまとめています。',
    url: `${siteConfig.url}/articles`,
    type: 'website',
  },
}

/** 記事の canonical URL を返す */
function getArticleCanonicalUrl(slug: string): string {
  // レビュー系 → /products/{serviceSlug}
  const reviewToProduct: Record<string, string> = {
    'surara-review': '/products/surara',
    'class-japan-review': '/products/class-japan',
    'ginga-review': '/products/ginga',
  }
  if (reviewToProduct[slug]) return reviewToProduct[slug]
  // その他 → /{slug}（既存の個別ページ）
  return `/${slug}`
}

/** カテゴリ名 → カテゴリオブジェクト のマップ */
function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export default function ArticlesPage() {
  const pageUrl = `${siteConfig.url}/articles`

  const breadcrumbItems = [
    { label: 'トップ', href: '/' },
    { label: '記事一覧' },
  ]
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbItems, siteConfig.url)
  const webPageJsonLd = generateWebPageJsonLd(
    '記事一覧｜不登校の子向けオンライン学習比較',
    '不登校の子の学習に関する記事一覧です。',
    pageUrl,
  )

  // カテゴリ別にグルーピング
  const articlesByCategory = articles.reduce<Record<string, typeof articles>>((acc, article) => {
    const key = article.categorySlug ?? 'other'
    if (!acc[key]) acc[key] = []
    acc[key].push(article)
    return acc
  }, {})

  // カテゴリの表示順（categories.tsのpriorityに従う）
  const sortedCategorySlugs = Object.keys(articlesByCategory).sort((a, b) => {
    const catA = getCategoryBySlug(a)
    const catB = getCategoryBySlug(b)
    return (catB?.priority ?? 0) - (catA?.priority ?? 0)
  })

  // テンプレートタイプのラベル
  const templateLabels: Record<string, { label: string; color: string }> = {
    review: { label: 'レビュー', color: 'bg-purple-100 text-purple-700' },
    solution: { label: '解説', color: 'bg-blue-100 text-blue-700' },
    guide: { label: 'ガイド', color: 'bg-green-100 text-green-700' },
    comparison: { label: '比較', color: 'bg-orange-100 text-orange-700' },
    faq: { label: 'FAQ', color: 'bg-gray-100 text-gray-700' },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* ページヘッダー */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-8">
            {/* パンくずリスト */}
            <nav aria-label="パンくずリスト" className="text-sm text-gray-500 mb-4">
              <ol className="flex flex-wrap gap-1 items-center">
                <li>
                  <Link href="/" className="hover:text-indigo-600">
                    トップ
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li className="text-gray-700 font-medium">記事一覧</li>
              </ol>
            </nav>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">記事一覧</h1>
            <p className="text-gray-600">
              不登校の子どもの学習をサポートする情報を、テーマ別にまとめています。
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* 全記事数 */}
          <p className="text-sm text-gray-500 mb-6">
            全 <span className="font-bold text-gray-800">{articles.length}</span> 記事
          </p>

          {/* カテゴリ別記事リスト */}
          {sortedCategorySlugs.map((categorySlug) => {
            const categoryArticles = articlesByCategory[categorySlug]
            const category = getCategoryBySlug(categorySlug)

            return (
              <section key={categorySlug} className="mb-10">
                {/* カテゴリ見出し */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{category?.icon ?? '📄'}</span>
                  <h2 className="text-lg font-bold text-gray-900">
                    {category?.name ?? categorySlug}
                  </h2>
                  <Link
                    href={`/category/${categorySlug}`}
                    className="text-xs text-indigo-600 hover:underline ml-auto"
                  >
                    カテゴリ一覧 →
                  </Link>
                </div>

                {/* 記事カード */}
                <div className="grid gap-4">
                  {categoryArticles.map((article) => {
                    const href = getArticleCanonicalUrl(article.slug)
                    const tType = article.templateType ?? 'other'
                    const templateInfo = templateLabels[tType] ?? {
                      label: tType,
                      color: 'bg-gray-100 text-gray-600',
                    }

                    return (
                      <Link
                        key={article.slug}
                        href={href}
                        className="block bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md hover:border-indigo-300 transition-all"
                      >
                        {/* サムネイル画像 */}
                        {article.thumbnail && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={article.thumbnail}
                            alt={article.title}
                            width={800}
                            height={450}
                            className="w-full h-40 object-cover"
                            loading="lazy"
                          />
                        )}
                        <div className="p-5">
                          <div className="flex flex-wrap gap-2 mb-2">
                            <span
                              className={`text-xs font-bold px-2 py-0.5 rounded ${templateInfo.color}`}
                            >
                              {templateInfo.label}
                            </span>
                            {article.tags?.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                          <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1 leading-snug">
                            {article.title}
                          </h3>
                          <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                            {article.description}
                          </p>
                          <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
                            {article.readingTimeMin && (
                              <span>📖 約{article.readingTimeMin}分</span>
                            )}
                            <span>更新: {article.updatedAt}</span>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </section>
            )
          })}

          {/* カテゴリ一覧へのリンク */}
          <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="font-bold text-gray-900 mb-4">カテゴリから探す</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.slice(0, 6).map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-all text-sm"
                >
                  <span>{cat.icon}</span>
                  <span className="text-gray-700">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* ランキングへの誘導 */}
          <div className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-700 rounded-xl p-6 text-white text-center">
            <p className="font-bold mb-2">サービスを比較・検討したい方はこちら</p>
            <Link
              href="/ranking"
              className="inline-block bg-white text-indigo-700 font-bold px-6 py-2 rounded-lg text-sm hover:bg-indigo-50 transition-colors"
            >
              おすすめランキングを見る →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
