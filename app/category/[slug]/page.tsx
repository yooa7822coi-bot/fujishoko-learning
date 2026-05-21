import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getAllCategorySlugs } from '@/data/categories'
import { getArticlesByCategorySlug } from '@/data/articles'
import { siteConfig } from '@/data/site'
import { generateBreadcrumbJsonLd, generateWebPageJsonLd } from '@/lib/structuredData'
import type { CategorySlug } from '@/types/category'

// ============================================================
// 静的パス生成
// ============================================================
export async function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }))
}

// ============================================================
// メタデータ
// ============================================================
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) return {}

  const canonicalUrl = `${siteConfig.url}/category/${category.slug}`

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    keywords: category.keywords,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      locale: 'ja_JP',
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: category.seoTitle,
      description: category.seoDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: category.seoTitle,
      description: category.seoDescription,
    },
  }
}

// ============================================================
// テンプレート種別の日本語ラベル
// ============================================================
const templateLabels: Record<string, string> = {
  ranking: 'ランキング',
  comparison: '比較',
  review: 'レビュー',
  reputation: '口コミ',
  solution: '悩み解決',
  guide: '選び方',
  faq: 'FAQ',
  trend: 'キャンペーン',
}

// ============================================================
// 読了時間の表示
// ============================================================
function ReadingTime({ min }: { min?: number }) {
  if (!min) return null
  return (
    <span className="inline-flex items-center gap-1 text-xs text-gray-500">
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      約{min}分
    </span>
  )
}

// ============================================================
// カテゴリページコンポーネント
// ============================================================
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = getCategoryBySlug(slug as CategorySlug)
  if (!category) notFound()

  const articles = getArticlesByCategorySlug(slug)
  const pageUrl = `${siteConfig.url}/category/${category.slug}`

  // ---- 構造化データ ----
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(
    [
      { label: 'トップ', href: '/' },
      { label: category.name, href: `/category/${category.slug}` },
    ],
    siteConfig.url,
  )

  const webPageJsonLd = generateWebPageJsonLd(
    category.seoTitle,
    category.seoDescription,
    pageUrl,
  )

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <div className="min-h-screen bg-gray-50">
        {/* ヘッダー */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors">
              {siteConfig.name}
            </Link>
            <nav className="flex items-center gap-4 text-sm text-gray-600">
              <Link href="/ranking" className="hover:text-blue-600 transition-colors">ランキング</Link>
              <Link href="/comparison" className="hover:text-blue-600 transition-colors">比較</Link>
            </nav>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          {/* パンくずリスト */}
          <nav aria-label="パンくず" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">トップ</Link>
              </li>
              <li aria-hidden="true" className="text-gray-300">›</li>
              <li className="text-gray-800 font-medium">{category.name}</li>
            </ol>
          </nav>

          {/* カテゴリヘッダー */}
          <div className={`rounded-2xl p-8 mb-8 ${category.color.bg} border ${category.color.border}`}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl" role="img" aria-label={category.name}>
                {category.icon}
              </span>
              <div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${category.color.badge} mr-2`}>
                  {category.shortName}
                </span>
                <span className="text-xs text-gray-500">
                  {articles.length}件の記事
                </span>
              </div>
            </div>
            <h1 className={`text-2xl md:text-3xl font-bold mb-3 ${category.color.text}`}>
              {category.seoTitle}
            </h1>
            <p className="text-gray-700 leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* 記事一覧 */}
          {articles.length > 0 ? (
            <section aria-labelledby="articles-heading">
              <h2 id="articles-heading" className="text-lg font-bold text-gray-800 mb-4">
                この カテゴリの記事一覧
              </h2>
              <div className="space-y-4">
                {articles.map((article) => (
                  <article
                    key={article.slug}
                    className="bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-300 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {article.templateType && (
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${category.color.badge}`}>
                              {templateLabels[article.templateType] ?? article.templateType}
                            </span>
                          )}
                          {article.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <Link href={`/${article.slug}`}>
                          <h3 className="text-base font-bold text-gray-900 hover:text-blue-600 transition-colors leading-snug mb-1">
                            {article.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-3">
                          {article.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <time dateTime={article.updatedAt}>
                            更新：{article.updatedAt.replace(/-/g, '/')}
                          </time>
                          <ReadingTime min={article.readingTimeMin} />
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
              <p className="text-gray-500 text-sm">このカテゴリの記事は準備中です。</p>
              <Link
                href="/"
                className="mt-4 inline-block text-blue-600 text-sm hover:underline"
              >
                トップページを見る
              </Link>
            </div>
          )}

          {/* カテゴリナビゲーション */}
          <section className="mt-12">
            <h2 className="text-lg font-bold text-gray-800 mb-4">他のカテゴリを見る</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { slug: 'ranking', name: 'おすすめランキング', icon: '🏆' },
                { slug: 'comparison', name: '比較', icon: '⚖️' },
                { slug: 'brand-review', name: 'サービスレビュー', icon: '📝' },
                { slug: 'solution', name: '悩み解決', icon: '💡' },
                { slug: 'guide', name: '選び方', icon: '🗺️' },
                { slug: 'faq', name: 'FAQ', icon: '❓' },
              ]
                .filter((c) => c.slug !== slug)
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all"
                  >
                    <span>{c.icon}</span>
                    <span className="font-medium">{c.name}</span>
                  </Link>
                ))}
            </div>
          </section>

          {/* CTA */}
          <section className="mt-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-7 text-white text-center">
            <p className="text-sm font-medium mb-2 opacity-90">
              まずは無料で試してみませんか？
            </p>
            <h2 className="text-xl font-bold mb-4">
              お子さんに合ったサービスを見つける
            </h2>
            <Link
              href="/ranking"
              className="inline-block bg-white text-blue-700 font-bold px-6 py-3 rounded-full text-sm hover:bg-blue-50 transition-colors"
            >
              ランキングを見る →
            </Link>
          </section>
        </main>

        {/* フッター */}
        <footer className="mt-16 border-t border-gray-200 bg-white">
          <div className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-gray-500">
            <p className="mb-1">{siteConfig.affiliateDisclosure}</p>
            <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          </div>
        </footer>
      </div>
    </>
  )
}
