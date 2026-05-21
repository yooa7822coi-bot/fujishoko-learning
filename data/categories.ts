import type { Category, CategorySlug } from '@/types/category'

export const categories: Category[] = [
  // ============================================================
  // 1. おすすめランキング（商業的意図 ★★★★★）
  // ============================================================
  {
    slug: 'ranking',
    name: 'おすすめランキング',
    shortName: 'ランキング',
    description: '不登校の子向けオンライン学習サービスを複数の評価軸で比較・ランキング形式で紹介。',
    seoTitle: '不登校 オンライン学習 おすすめランキング【2025年最新】',
    seoDescription: '不登校の小中学生向けオンライン学習サービスを編集部が徹底比較。すらら・クラスジャパン・銀河など人気サービスのランキング・評価・料金を解説。',
    keywords: ['不登校 おすすめ', '不登校 オンライン学習 ランキング', '不登校 通信教育 おすすめ'],
    icon: '🏆',
    color: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-300',
      badge: 'bg-amber-100 text-amber-700',
    },
    primaryTemplate: 'ranking',
    relatedTemplates: ['comparison', 'guide'],
    searchIntent: 'commercial',
    priority: 10,
  },

  // ============================================================
  // 2. 比較（商業的意図 ★★★★★）
  // ============================================================
  {
    slug: 'comparison',
    name: '比較',
    shortName: '比較',
    description: '複数サービスを料金・機能・サポートなどの軸で比較した記事。迷っている読者の最終判断を後押しする。',
    seoTitle: '不登校 オンライン学習 比較【2025年】料金・機能・口コミを徹底比較',
    seoDescription: 'すらら・クラスジャパン・家庭教師の銀河を料金・出席扱い・発達特性対応で徹底比較。お子さんに合ったサービス選びをサポートします。',
    keywords: ['不登校 オンライン学習 比較', 'すらら クラスジャパン 比較', '不登校 通信教育 比較'],
    icon: '⚖️',
    color: {
      bg: 'bg-indigo-50',
      text: 'text-indigo-700',
      border: 'border-indigo-300',
      badge: 'bg-indigo-100 text-indigo-700',
    },
    primaryTemplate: 'comparison',
    relatedTemplates: ['ranking', 'guide'],
    searchIntent: 'commercial',
    priority: 9,
  },

  // ============================================================
  // 3. 口コミ・評判（商業的意図 ★★★★）
  // ============================================================
  {
    slug: 'review',
    name: '口コミ・評判',
    shortName: '口コミ',
    description: '保護者・お子さんの体験談をもとにした口コミ・評判まとめ記事。',
    seoTitle: '不登校 オンライン学習 口コミ・評判【保護者の体験談】',
    seoDescription: '不登校の子を持つ保護者の口コミ・体験談を紹介。すらら・クラスジャパン・銀河の実際の使用感・メリット・デメリットをまとめています。',
    keywords: ['すらら 口コミ', 'クラスジャパン 評判', '家庭教師の銀河 口コミ', '不登校 学習 口コミ'],
    icon: '💬',
    color: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-300',
      badge: 'bg-blue-100 text-blue-700',
    },
    primaryTemplate: 'reputation',
    relatedTemplates: ['review', 'faq'],
    searchIntent: 'commercial',
    priority: 8,
  },

  // ============================================================
  // 4. 料金（商業的意図 ★★★★）
  // ============================================================
  {
    slug: 'pricing',
    name: '料金',
    shortName: '料金',
    description: '各サービスの料金・プラン・コスパを詳しく解説する記事カテゴリ。',
    seoTitle: '不登校 オンライン学習 料金比較【2025年最新】月額・入会金・コスパを解説',
    seoDescription: 'すらら・クラスジャパン・家庭教師の銀河の月額料金・入会金・プランを比較。不登校の子向けオンライン学習の費用対効果を解説します。',
    keywords: ['すらら 料金', 'クラスジャパン 料金', '不登校 学習 料金', '不登校 通信教育 費用'],
    icon: '💰',
    color: {
      bg: 'bg-green-50',
      text: 'text-green-700',
      border: 'border-green-300',
      badge: 'bg-green-100 text-green-700',
    },
    primaryTemplate: 'comparison',
    relatedTemplates: ['ranking', 'guide'],
    searchIntent: 'commercial',
    priority: 7,
  },

  // ============================================================
  // 5. 選び方（情報探索意図 ★★★）
  // ============================================================
  {
    slug: 'guide',
    name: '選び方',
    shortName: '選び方',
    description: '何を基準に選べばよいか迷っている読者向けの選び方ガイド記事。',
    seoTitle: '不登校 オンライン学習の選び方【失敗しない5つのポイント】',
    seoDescription: '不登校の子に合うオンライン学習サービスの選び方を解説。出席扱い・発達特性・高校受験・料金など重要な比較ポイントと失敗しない選び方を紹介。',
    keywords: ['不登校 オンライン学習 選び方', '不登校 通信教育 どれがいい', '不登校 勉強 サービス 選ぶ'],
    icon: '🗺️',
    color: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-300',
      badge: 'bg-emerald-100 text-emerald-700',
    },
    primaryTemplate: 'guide',
    relatedTemplates: ['ranking', 'comparison'],
    searchIntent: 'informational',
    priority: 7,
  },

  // ============================================================
  // 6. 初心者向け（情報探索意図 ★★★）
  // ============================================================
  {
    slug: 'beginner',
    name: '初心者向け',
    shortName: '入門',
    description: '不登校や学習サービスについて初めて調べる保護者向けの入門記事。',
    seoTitle: '不登校の子の学習サポート入門｜オンライン学習サービスとは？',
    seoDescription: '不登校の子の学習をオンラインでサポートする方法を初心者向けに解説。サービスの種類・選び方・始め方をわかりやすく紹介します。',
    keywords: ['不登校 勉強 どうする', '不登校 学習 始め方', '不登校 通信教育 とは'],
    icon: '🌱',
    color: {
      bg: 'bg-teal-50',
      text: 'text-teal-700',
      border: 'border-teal-300',
      badge: 'bg-teal-100 text-teal-700',
    },
    primaryTemplate: 'guide',
    relatedTemplates: ['solution', 'faq'],
    searchIntent: 'informational',
    priority: 6,
  },

  // ============================================================
  // 7. 悩み解決（情報探索意図 ★★★）
  // ============================================================
  {
    slug: 'solution',
    name: '悩み解決',
    shortName: '悩み解決',
    description: '保護者の具体的な悩みに答える問題解決型の記事。',
    seoTitle: '不登校の勉強の遅れが心配｜解決策と活用できるサービスを解説',
    seoDescription: '不登校で勉強が遅れた子の学習の取り戻し方を解説。発達特性・出席扱い・受験への対応など、よくある悩みと解決策をまとめています。',
    keywords: ['不登校 勉強 遅れ', '不登校 どうしたらいい', '不登校 学習 対策'],
    icon: '💡',
    color: {
      bg: 'bg-yellow-50',
      text: 'text-yellow-700',
      border: 'border-yellow-300',
      badge: 'bg-yellow-100 text-yellow-700',
    },
    primaryTemplate: 'solution',
    relatedTemplates: ['guide', 'faq'],
    searchIntent: 'informational',
    priority: 7,
  },

  // ============================================================
  // 8. 商標レビュー（商業的意図 ★★★★★）
  // ============================================================
  {
    slug: 'brand-review',
    name: '商標レビュー',
    shortName: 'レビュー',
    description: '特定のサービス名・ブランド名で検索する読者向けの詳細レビュー記事。',
    seoTitle: 'サービス名 口コミ・評判・料金【2025年最新】徹底解説',
    seoDescription: 'サービスの特徴・料金・メリット・デメリットを編集部が徹底解説。無料体験の申し込み方法まで詳しく紹介します。',
    keywords: ['すらら 評判', 'クラスジャパン 口コミ', '家庭教師の銀河 評判', 'サービス名 レビュー'],
    icon: '📝',
    color: {
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      border: 'border-purple-300',
      badge: 'bg-purple-100 text-purple-700',
    },
    primaryTemplate: 'review',
    relatedTemplates: ['reputation', 'comparison'],
    searchIntent: 'navigational',
    priority: 9,
  },

  // ============================================================
  // 9. キャンペーン（取引意図 ★★★★★）
  // ============================================================
  {
    slug: 'campaign',
    name: 'キャンペーン',
    shortName: 'キャンペーン',
    description: '無料体験・入会キャンペーン・割引情報をまとめた取引意図の高い記事。',
    seoTitle: '不登校 オンライン学習 キャンペーン・無料体験【2025年最新】',
    seoDescription: 'すらら・クラスジャパン・家庭教師の銀河の最新キャンペーン・無料体験情報をまとめました。お得に始める方法を解説します。',
    keywords: ['すらら キャンペーン', '不登校 学習 無料体験', 'クラスジャパン 体験', '不登校 サービス 割引'],
    icon: '🎁',
    color: {
      bg: 'bg-pink-50',
      text: 'text-pink-700',
      border: 'border-pink-300',
      badge: 'bg-pink-100 text-pink-700',
    },
    primaryTemplate: 'trend',
    relatedTemplates: ['ranking', 'review'],
    searchIntent: 'transactional',
    priority: 8,
  },

  // ============================================================
  // 10. FAQ（情報探索意図 ★★）
  // ============================================================
  {
    slug: 'faq',
    name: 'FAQ',
    shortName: 'FAQ',
    description: '不登校・学習サービスに関するよくある質問と回答をまとめた記事。',
    seoTitle: '不登校 オンライン学習 よくある質問【FAQ】',
    seoDescription: '不登校のお子さんを持つ保護者からよく聞かれる質問をまとめました。出席扱い・発達特性・料金・申し込み方法など詳しく解説します。',
    keywords: ['不登校 よくある質問', '不登校 オンライン学習 疑問', '不登校 通信教育 FAQ'],
    icon: '❓',
    color: {
      bg: 'bg-gray-50',
      text: 'text-gray-700',
      border: 'border-gray-300',
      badge: 'bg-gray-100 text-gray-700',
    },
    primaryTemplate: 'faq',
    relatedTemplates: ['solution', 'guide'],
    searchIntent: 'informational',
    priority: 5,
  },
]

/** スラッグからカテゴリを取得 */
export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

/** カテゴリスラッグの一覧を取得 */
export function getAllCategorySlugs(): CategorySlug[] {
  return categories.map((c) => c.slug)
}

/** カテゴリを優先度順（降順）で取得 */
export function getCategoriesByPriority(): Category[] {
  return [...categories].sort((a, b) => b.priority - a.priority)
}
