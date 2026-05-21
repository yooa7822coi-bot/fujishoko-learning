import type { TemplateType } from './article-template'

/** カテゴリ識別子（URLスラッグと一致） */
export type CategorySlug =
  | 'ranking'       // おすすめランキング
  | 'comparison'    // 比較
  | 'review'        // 口コミ・評判
  | 'pricing'       // 料金
  | 'guide'         // 選び方
  | 'beginner'      // 初心者向け
  | 'solution'      // 悩み解決
  | 'brand-review'  // 商標レビュー
  | 'campaign'      // キャンペーン
  | 'faq'           // FAQ

/** カテゴリ定義 */
export interface Category {
  slug: CategorySlug
  name: string
  shortName: string
  description: string

  // SEO
  seoTitle: string
  seoDescription: string
  keywords: string[]

  // 表示
  icon: string
  color: {
    bg: string
    text: string
    border: string
    badge: string
  }

  // 関連テンプレート（このカテゴリに適したテンプレート）
  primaryTemplate: TemplateType
  relatedTemplates: TemplateType[]

  // 検索意図
  searchIntent: 'informational' | 'commercial' | 'transactional' | 'navigational'

  // 優先度（サイトマップ・内部リンク用）
  priority: number  // 1〜10
}
