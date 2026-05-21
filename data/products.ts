/**
 * data/products.ts
 * 商品（サービス）データの一元管理
 *
 * /products/[slug] ルートで使うクリーンなスラッグと
 * 既存の reviews.ts / services.ts を橋渡しするアダプター。
 * アフィリエイトリンクは lib/affiliateLinks.ts で管理。
 */

import type { ServiceId } from '@/types/service'
import type { ServiceReview } from '@/types/review'
import { getReviewBySlug, getAllReviewSlugs } from '@/data/reviews'
import { services } from '@/data/services'

// ─────────────────────────────────────────────────────────────
// 商品スラッグ定義
// /products/surara, /products/class-japan, /products/ginga
// ─────────────────────────────────────────────────────────────
export const PRODUCT_SLUGS = ['surara', 'class-japan', 'ginga'] as const
export type ProductSlug = (typeof PRODUCT_SLUGS)[number]

/** 商品スラッグ → レビュースラッグ */
const SLUG_TO_REVIEW_SLUG: Record<ProductSlug, string> = {
  surara: 'surara-review',
  'class-japan': 'class-japan-review',
  ginga: 'ginga-review',
}

/** 商品スラッグ → サービスID */
const SLUG_TO_SERVICE_ID: Record<ProductSlug, ServiceId> = {
  surara: 'surara',
  'class-japan': 'class-japan',
  ginga: 'ginga',
}

/** 商品スラッグ → 表示名 */
export const PRODUCT_DISPLAY_NAMES: Record<ProductSlug, string> = {
  surara: 'すらら',
  'class-japan': 'クラスジャパン小中学園',
  ginga: '家庭教師の銀河',
}

// ─────────────────────────────────────────────────────────────
// ヘルパー関数
// ─────────────────────────────────────────────────────────────

/** generateStaticParams 用: 全商品スラッグ一覧 */
export function getAllProductSlugs(): ProductSlug[] {
  return [...PRODUCT_SLUGS]
}

/** 文字列がProductSlugかどうかを判定 */
export function isProductSlug(slug: string): slug is ProductSlug {
  return (PRODUCT_SLUGS as readonly string[]).includes(slug)
}

/** 商品スラッグからレビューデータを取得 */
export function getReviewByProductSlug(productSlug: ProductSlug): ServiceReview | undefined {
  return getReviewBySlug(SLUG_TO_REVIEW_SLUG[productSlug])
}

/** 商品スラッグからサービスデータを取得 */
export function getServiceByProductSlug(productSlug: ProductSlug) {
  const serviceId = SLUG_TO_SERVICE_ID[productSlug]
  return services.find((s) => s.id === serviceId)
}

/** レビュースラッグ → 商品スラッグ への逆引きマップ */
const REVIEW_SLUG_TO_PRODUCT_SLUG: Record<string, ProductSlug> = Object.fromEntries(
  Object.entries(SLUG_TO_REVIEW_SLUG).map(([product, review]) => [review, product as ProductSlug]),
)

/** レビュースラッグから商品スラッグを取得 (例: 'surara-review' → 'surara') */
export function getProductSlugFromReviewSlug(reviewSlug: string): ProductSlug | undefined {
  return REVIEW_SLUG_TO_PRODUCT_SLUG[reviewSlug]
}

/** サービスID → 商品スラッグ */
const SERVICE_ID_TO_PRODUCT_SLUG: Record<ServiceId, ProductSlug> = Object.fromEntries(
  Object.entries(SLUG_TO_SERVICE_ID).map(([product, serviceId]) => [
    serviceId,
    product as ProductSlug,
  ]),
) as Record<ServiceId, ProductSlug>

/** サービスIDから商品スラッグを取得 */
export function getProductSlugFromServiceId(serviceId: ServiceId): ProductSlug | undefined {
  return SERVICE_ID_TO_PRODUCT_SLUG[serviceId]
}

/** 全商品データ（レビュー＋サービス）をまとめて取得 */
export function getAllProducts() {
  return PRODUCT_SLUGS.map((slug) => ({
    slug,
    displayName: PRODUCT_DISPLAY_NAMES[slug],
    review: getReviewByProductSlug(slug),
    service: getServiceByProductSlug(slug),
  }))
}
