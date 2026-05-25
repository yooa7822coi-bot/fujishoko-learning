import type { MetadataRoute } from 'next'
import { getAllReviewSlugs } from '@/data/reviews'
import { getAllCategorySlugs } from '@/data/categories'
import { getAllProductSlugs } from '@/data/products'
import { siteConfig } from '@/data/site'

// GitHub Pages 静的エクスポートに必要
export const dynamic = 'force-static'

/** レビュー以外の記事スラッグ（手動管理） */
const ARTICLE_SLUGS = ['attendance-system', 'high-school-exam', 'adhd-learning']

/** 書籍・特集ページ */
const SPECIAL_PAGES = ['recommended-books']

/** 静的ページのURL（about, privacy, disclaimer）*/
const INFO_PAGES = ['about', 'privacy', 'disclaimer']

/**
 * Next.js App Router の動的 sitemap.xml 生成
 * ビルド時に /sitemap.xml として出力される
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url
  // ISO 8601 形式の最終更新日（data/site.ts の lastConfirmedDate を使用）
  const lastModified = new Date(siteConfig.lastConfirmedDate)

  // ── 静的ページ ──
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/ranking`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/comparison`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]

  // ── 動的ページ（サービスレビュー記事）──
  const reviewPages: MetadataRoute.Sitemap = getAllReviewSlugs().map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // ── カテゴリ一覧ページ ──
  const categoryPages: MetadataRoute.Sitemap = getAllCategorySlugs().map((slug) => ({
    url: `${baseUrl}/category/${slug}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  // ── 記事ページ（レビュー以外）──
  const articlePages: MetadataRoute.Sitemap = ARTICLE_SLUGS.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // ── /products/[slug] ページ ──
  const productPages: MetadataRoute.Sitemap = getAllProductSlugs().map((slug) => ({
    url: `${baseUrl}/products/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // ── /articles 記事一覧ページ ──
  const articlesListPage: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/articles`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
  ]

  // ── 運営情報ページ（about, privacy, disclaimer）──
  const infoPages: MetadataRoute.Sitemap = INFO_PAGES.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified,
    changeFrequency: 'yearly' as const,
    priority: 0.2,
  }))

  // ── 書籍・特集ページ ──
  const specialPages: MetadataRoute.Sitemap = SPECIAL_PAGES.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    ...staticPages,
    ...reviewPages,
    ...productPages,
    ...articlePages,
    ...articlesListPage,
    ...categoryPages,
    ...infoPages,
    ...specialPages,
  ]
}
