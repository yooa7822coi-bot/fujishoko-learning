export type ServiceId = 'surara' | 'class-japan' | 'ginga'
export type TroubleType = 'attendance' | 'delay' | 'exam' | 'development' | 'cost'
export type CtaType = 'trial' | 'document' | 'contact'
export type SupportLevel = 'yes' | 'no' | 'partial'

export interface ServicePricing {
  monthly: string
  enrollment: string
  trialLabel: string
  note: string
  confirmedAt: string
}

export interface ComparisonValue {
  supported: SupportLevel
  label: string
  note?: string
}

/** 編集部による10項目評価スコア（1.0〜5.0、0.5刻み） */
export interface ServiceScores {
  pricing: number         // 料金
  trackRecord: number     // 実績
  reviews: number         // 口コミ評価
  support: number         // サポート
  usability: number       // 使いやすさ
  beginnerFriendly: number // 初心者向け度
  valueForMoney: number   // コスパ
  uniqueness: number      // 独自性
  campaign: number        // キャンペーン
  overall: number         // 総合おすすめ度
}

export const SCORE_LABELS: Record<keyof ServiceScores, string> = {
  pricing: '料金',
  trackRecord: '実績',
  reviews: '口コミ評価',
  support: 'サポート',
  usability: '使いやすさ',
  beginnerFriendly: '初心者向け度',
  valueForMoney: 'コスパ',
  uniqueness: '独自性',
  campaign: 'キャンペーン',
  overall: '総合おすすめ度',
}

export interface Service {
  id: ServiceId
  rank: number
  rankLabel: string
  name: string
  shortName: string
  tagline: string
  description: string
  logoText: string
  themeColor: string
  bgColor: string
  borderColor: string
  ctaColor: string
  ctaHoverColor: string
  pricing: ServicePricing
  scores: ServiceScores
  recommendedFor: TroubleType[]
  features: {
    attendance: ComparisonValue
    selfPace: ComparisonValue
    examSupport: ComparisonValue
    development: ComparisonValue
    community: ComparisonValue
  }
  strengths: string[]
  weaknesses: string[]
  notSuitableFor: string[]
  targetGrades: string
  format: string
  officialUrl: string
  updatedAt: string
  badges: string[]
}
