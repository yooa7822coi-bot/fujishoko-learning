import type { CategorySlug } from './category'
import type { TemplateType } from './article-template'

export interface Article {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string

  /**
   * カテゴリ表示名（旧フィールド。後方互換のため残す）
   * 新規記事は categorySlug を使用すること。
   */
  category: string

  /** カテゴリスラッグ（/category/[slug] ルーティングに使用） */
  categorySlug?: CategorySlug

  /** 使用したテンプレート種別 */
  templateType?: TemplateType

  tags: string[]

  /** 推定読了時間（分）- 任意 */
  readingTimeMin?: number

  /** アイキャッチ画像パス - 任意 */
  thumbnail?: string
}
