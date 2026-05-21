import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ReviewPage } from '@/components/review/ReviewPage'
import { getReviewBySlug, getAllReviewSlugs } from '@/data/reviews'
import { services } from '@/data/services'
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
  return getAllReviewSlugs().map((slug) => ({ slug }))
}

/** 動的メタデータ */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const review = getReviewBySlug(slug)

  if (!review) {
    return { title: 'ページが見つかりません' }
  }

  const service = services.find((s) => s.id === review.serviceId)
  const url = `${siteConfig.url}/${slug}`

  return {
    title: review.metaTitle,
    description: review.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: review.metaTitle,
      description: review.metaDescription,
      url,
      // metadataBase があるので相対パスでOK
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: review.metaTitle }],
      type: 'article',
      publishedTime: service?.updatedAt,
      modifiedTime: service?.updatedAt,
      locale: 'ja_JP',
    },
    twitter: {
      card: 'summary_large_image',
      title: review.metaTitle,
      description: review.metaDescription,
      images: [siteConfig.ogImage],
    },
  }
}

export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params
  const review = getReviewBySlug(slug)

  if (!review) {
    notFound()
  }

  const service = services.find((s) => s.id === review.serviceId)
  const pageUrl = `${siteConfig.url}/${slug}`
  const dateStr = service?.updatedAt ?? siteConfig.lastConfirmedDate

  // ── 構造化データ ──

  // 1. BreadcrumbList
  const breadcrumbItems = [
    { label: 'トップ', href: '/' },
    { label: 'ランキング', href: '/ranking' },
    { label: `${service?.shortName ?? ''}の口コミ・評判` },
  ]
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbItems, siteConfig.url)

  // 2. FAQPage（サービス固有FAQ）
  const reviewFaqsAsJsonLd: Faq[] = review.faqs.map((faq, i) => ({
    id: `review-faq-${i}`,
    question: faq.question,
    answer: faq.answer,
  }))
  const faqJsonLd = generateFaqJsonLd(reviewFaqsAsJsonLd)

  // 3. Review（編集部による評価レビュー）—— service が必ず存在する前提
  const reviewJsonLd = service
    ? generateReviewJsonLd(review, service, siteConfig.url, siteConfig.name)
    : null

  // 4. Article
  const articleJsonLd = generateArticleJsonLd({
    title: review.metaTitle,
    description: review.metaDescription,
    url: pageUrl,
    datePublished: dateStr,
    dateModified: dateStr,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
  })

  // 5. WebPage
  const webPageJsonLd = generateWebPageJsonLd(review.metaTitle, review.metaDescription, pageUrl)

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
