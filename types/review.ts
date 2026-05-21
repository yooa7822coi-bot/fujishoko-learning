import type { ServiceId } from './service'

/** ユーザー口コミ */
export interface UserReview {
  nickname: string        // 例: "30代 母"
  situation?: string      // 例: "小6・ADHD" (お子さんの状況)
  text: string
  rating: number          // 1〜5
  date: string            // 例: "2025年3月"
  source: string          // 例: "保護者アンケート（編集部調査）"
}

/** 料金プラン */
export interface PricingPlan {
  name: string            // 例: "小中コース"
  monthly: string         // 例: "8,228円（税込）"
  enrollment: string      // 例: "11,000円（税込）"
  notes: string[]         // 注意事項
  recommended?: boolean   // おすすめプランフラグ
}

/** 特徴 */
export interface ReviewFeature {
  icon: string
  title: string
  body: string
}

/** メリット */
export interface ReviewMerit {
  title: string
  body: string
}

/** デメリット */
export interface ReviewDemerit {
  title: string
  body: string
  severity: 'high' | 'medium' | 'low'
}

/** 申し込みステップ */
export interface ApplicationStep {
  num: string
  title: string
  body: string
  tip?: string   // 補足・注意点
}

/** サービス個別FAQ */
export interface ReviewFaq {
  question: string
  answer: string
}

/** 他社比較ポイント */
export interface CompetitorPoint {
  label: string
  thisService: string
  others: string
}

/** サービス詳細レビューデータ */
export interface ServiceReview {
  serviceId: ServiceId
  slug: string            // URL slug (例: "surara-review")
  metaTitle: string       // SEO title
  metaDescription: string // SEO description
  updatedAt: string       // 例: "2025年5月20日"
  investigatedAt: string  // 例: "2025年5月"

  conclusion: {
    verdict: string       // 一言結論 (例: "発達特性のある子・学習の遅れに最もおすすめ")
    body: string          // 詳細説明 (2〜3文)
    recommended: boolean
  }

  basicInfo: { label: string; value: string }[]

  pricingPlans: PricingPlan[]
  pricingNote: string     // 料金免責注記

  features: ReviewFeature[]

  merits: ReviewMerit[]

  demerits: ReviewDemerit[]

  userReviews: UserReview[]
  reviewDisclaimer: string  // 口コミ免責文

  suitableFor: { icon: string; text: string }[]    // おすすめの人
  notSuitableFor: string[]                          // おすすめしない人

  competitorPoints: CompetitorPoint[]  // 他社比較

  applicationSteps: ApplicationStep[]

  cancellationNotes: string[]

  faqs: ReviewFaq[]
}
