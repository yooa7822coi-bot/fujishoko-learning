/**
 * /products/[slug] — 商品（サービス）詳細ページ
 * slug: surara | class-japan | ginga
 *
 * 既存の ReviewPage コンポーネントをベースに、
 * /products/ 配下のクリーンなURLで商品詳細を提供します。
 */

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ReviewPage } from '@/components/review/ReviewPage'
import {
  getAllProductSlugs,
  isProductSlug,
  getReviewByProductSlug,
  getServiceByProductSlug,
  PRODUCT_DISPLAY_NAMES,
} from '@/data/products'
import { siteConfig } from '@/data/site'
import {
  generateFaqJsonLd,
  generateWebPageJsonLd,
  generateBreadcrumbJsonLd,
  generateReviewJsonLd,
  generateArticleJsonLd,
} from '@/lib/structuredData'
import type { Faq } from '@/types/faq'

interface PageProps {
  params: Promise<{ slug: string }>
}

/** ビルド時に静的生成するスラッグ一覧 */
export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }))
}

/** 動的メタデータ */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params

  if (!isProductSlug(slug)) {
    return { title: 'ページが見つかりません' }
  }

  const review = getReviewByProductSlug(slug)
  const service = getServiceByProductSlug(slug)

  if (!review) {
    return { title: 'ページが見つかりません' }
  }

  const url = `${siteConfig.url}/products/${slug}`
  const displayName = PRODUCT_DISPLAY_NAMES[slug]

  return {
    title: `${displayName} 詳細・口コミ・料金【2025年最新】｜不登校の子向けオンライン学習比較`,
    description: review.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${displayName} 詳細・口コミ・料金【2025年最新】`,
      description: review.metaDescription,
      url,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: displayName }],
      type: 'article',
      publishedTime: service?.updatedAt,
      modifiedTime: service?.updatedAt,
      locale: 'ja_JP',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${displayName} 詳細・口コミ・料金`,
      description: review.metaDescription,
      images: [siteConfig.ogImage],
    },
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params

  if (!isProductSlug(slug)) {
    notFound()
  }

  const review = getReviewByProductSlug(slug)
  const service = getServiceByProductSlug(slug)

  if (!review) {
    notFound()
  }

  const displayName = PRODUCT_DISPLAY_NAMES[slug]
  const pageUrl = `${siteConfig.url}/products/${slug}`
  const dateStr = service?.updatedAt ?? siteConfig.lastConfirmedDate

  // ── 構造化データ ──
  const breadcrumbItems = [
    { label: 'トップ', href: '/' },
    { label: 'サービス一覧', href: '/ranking' },
    { label: `${displayName}の詳細` },
  ]
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbItems, siteConfig.url)

  const reviewFaqsAsJsonLd: Faq[] = review.faqs.map((faq, i) => ({
    id: `product-faq-${i}`,
    question: faq.question,
    answer: faq.answer,
  }))
  const faqJsonLd = generateFaqJsonLd(reviewFaqsAsJsonLd)

  const reviewJsonLd = service
    ? generateReviewJsonLd(review, service, siteConfig.url, siteConfig.name)
    : null

  const articleJsonLd = generateArticleJsonLd({
    title: `${displayName} 詳細・口コミ・料金`,
    description: review.metaDescription,
    url: pageUrl,
    datePublished: dateStr,
    dateModified: dateStr,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
  })

  const webPageJsonLd = generateWebPageJsonLd(
    `${displayName} 詳細・口コミ・料金`,
    review.metaDescription,
    pageUrl,
  )

  return (
    <>
      {/* ── 構造化データ（JSON-LD）── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {reviewJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <Header />
      <Breadcrumb items={breadcrumbItems} />

      <main className="bg-white">
        <ReviewPage review={review} />
      </main>

      <Footer />
    </>
  )
}
