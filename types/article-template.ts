/** テンプレート種別 */
export type TemplateType =
  | 'ranking'     // ランキング記事
  | 'comparison'  // 比較記事
  | 'review'      // 商標レビュー記事
  | 'reputation'  // 口コミ・評判記事
  | 'solution'    // 悩み解決記事
  | 'guide'       // 選び方記事
  | 'faq'         // FAQ記事
  | 'trend'       // トレンド記事

/** テンプレート内のセクション定義 */
export interface TemplateSection {
  id: string
  heading: string         // 見出しテキスト（{variable} でプレースホルダー可）
  level: 'h2' | 'h3'
  required: boolean
  content: string         // このセクションに書くべき内容の説明
  tip: string             // ライター向けアドバイス
  wordCount?: {
    min: number
    max: number
  }
  includes?: {
    table?: boolean       // 比較表・要点表を含む
    cta?: boolean         // CTAボタンを含む
    list?: boolean        // 箇条書きリストを含む
    image?: boolean       // 画像を含む
    faq?: boolean         // FAQブロックを含む
  }
}

/** CTA 配置設定 */
export interface CtaPlacement {
  position: 'top' | 'middle' | 'bottom'
  after: string            // どのセクションIDの後に配置するか
  type: 'trial' | 'document' | 'contact'
  label: string            // CTAの煽り文言
}

/** 記事テンプレート定義 */
export interface ArticleTemplate {
  type: TemplateType
  name: string             // テンプレート名（例: "ランキング記事テンプレート"）
  description: string      // このテンプレートの説明・使い方

  // ターゲット
  targetAudience: string   // 想定読者
  searchIntent: 'informational' | 'commercial' | 'transactional' | 'navigational'
  targetKeywords: string[] // 狙うキーワードパターン（例: "不登校 オンライン学習 おすすめ"）

  // SEO パターン
  titlePattern: string     // {year}・{service}・{keyword} などのプレースホルダー使用可
  descriptionPattern: string

  // 文字数目安
  targetWordCount: {
    min: number
    max: number
  }

  // 記事構成
  intro: {
    content: string        // 導入文の書き方
    tip: string
    wordCount: { min: number; max: number }
  }
  conclusion: {
    position: 'top' | 'after-intro' | 'before-cta'  // 結論の配置位置
    content: string
    tip: string
  }
  sections: TemplateSection[]

  // CTA 配置
  ctaPlacements: CtaPlacement[]

  // オプション
  hasComparisonTable: boolean
  hasFaq: boolean
  hasRelatedArticles: boolean
  hasUserReviews: boolean

  // 注意事項
  cautions: string[]       // 薬機法・景品表示法・YMYL観点からの注意点
}
