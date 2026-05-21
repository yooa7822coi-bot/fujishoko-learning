import type { Faq } from '@/types/faq'
import type { Service } from '@/types/service'
import type { ServiceReview } from '@/types/review'

// ============================================================
// 1. FAQPage
// ============================================================
export function generateFaqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// ============================================================
// 2. ItemList（ランキング一覧）
// ============================================================
export function generateItemListJsonLd(services: Service[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '不登校の子におすすめオンライン学習サービス比較',
    description: '不登校・登校しぶりの小中学生向けオンライン学習サービスを編集部が独自に評価したランキング',
    numberOfItems: services.length,
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.name,
      description: s.tagline,
      url: s.officialUrl,
    })),
  }
}

// ============================================================
// 3. WebPage
// ============================================================
export function generateWebPageJsonLd(title: string, description: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url,
    inLanguage: 'ja',
  }
}

// ============================================================
// 4. BreadcrumbList
// ============================================================
export function generateBreadcrumbJsonLd(
  items: { label: string; href?: string }[],
  baseUrl: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => {
      const entry: Record<string, unknown> = {
        '@type': 'ListItem',
        position: i + 1,
        name: item.label,
      }
      // href がある場合のみ item プロパティを付与（最後の要素は省略可能だが付与する）
      if (item.href) {
        entry.item = `${baseUrl}${item.href}`
      }
      return entry
    }),
  }
}

// ============================================================
// 5. Review（編集部による単一評価レビュー）
//    ※ 架空のユーザー評価を付与しない。編集部組織 (Organization) が評価者。
// ============================================================
export function generateReviewJsonLd(
  review: ServiceReview,
  service: Service,
  siteUrl: string,
  siteName: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    name: review.metaTitle,
    reviewBody: review.conclusion.body,
    datePublished: service.updatedAt,
    dateModified: service.updatedAt,
    // 評価者は編集部（組織）— 実在しないユーザーを装わない
    author: {
      '@type': 'Organization',
      name: siteName,
      url: siteUrl,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: service.scores.overall.toFixed(1),
      bestRating: '5',
      worstRating: '1',
      // 評価が編集部独自であることを明示
      description: '編集部による独自評価スコア（1.0〜5.0）',
    },
    // レビュー対象サービス
    itemReviewed: {
      '@type': 'SoftwareApplication',
      name: service.name,
      applicationCategory: 'EducationalApplication',
      description: service.tagline,
      url: service.officialUrl,
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        // 要見積もりサービスは price を省略
        ...(service.pricing.monthly !== '要問い合わせ'
          ? {
              price: service.pricing.monthly,
              priceCurrency: 'JPY',
            }
          : {
              price: '0',  // 無料体験あり
              priceCurrency: 'JPY',
              description: '料金は個別見積もり。まずは無料体験をご利用ください。',
            }),
      },
    },
    // 出典 URL
    url: `${siteUrl}/${review.slug}`,
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: siteUrl,
    },
  }
}

// ============================================================
// 6. Article（レビュー記事用）
// ============================================================
export function generateArticleJsonLd({
  title,
  description,
  url,
  datePublished,
  dateModified,
  siteName,
  siteUrl,
}: {
  title: string
  description: string
  url: string
  datePublished: string
  dateModified: string
  siteName: string
  siteUrl: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished,
    dateModified,
    inLanguage: 'ja',
    author: {
      '@type': 'Organization',
      name: siteName,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: siteUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  }
}

// ============================================================
// 7. WebSite（サイト全体）
// ============================================================
export function generateWebSiteJsonLd(siteName: string, siteUrl: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    description,
    inLanguage: 'ja',
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: siteUrl,
    },
  }
}
