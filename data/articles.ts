import type { Article } from '@/types/article'

export const articles: Article[] = [
  {
    slug: 'surara-review',
    title: 'すらら の口コミ・評判・料金まとめ｜不登校の子に向いている理由を解説',
    description:
      'すならの特徴・料金・メリット・デメリットを詳しく解説。発達特性や出席扱いへの対応についても紹介。',
    publishedAt: '2025-05-20',
    updatedAt: '2025-05-20',
    category: 'サービスレビュー',
    categorySlug: 'brand-review',
    templateType: 'review',
    tags: ['すらら', '不登校', '発達特性', '出席扱い'],
    readingTimeMin: 12,
  },
  {
    slug: 'class-japan-review',
    title: 'クラスジャパン小中学園の口コミ・料金・評判｜出席扱いの仕組みを解説',
    description:
      'クラスジャパン小中学園の特徴・料金・メリット・デメリット。出席扱い申請の流れも解説。',
    publishedAt: '2025-05-20',
    updatedAt: '2025-05-20',
    category: 'サービスレビュー',
    categorySlug: 'brand-review',
    templateType: 'review',
    tags: ['クラスジャパン', '不登校', '出席扱い', 'フリースクール'],
    readingTimeMin: 11,
  },
  {
    slug: 'ginga-review',
    title: '家庭教師の銀河の口コミ・評判・料金｜不登校専門の個別指導を徹底解説',
    description:
      '家庭教師の銀河の特徴・料金・メリット・デメリット。高校受験サポートについても解説。',
    publishedAt: '2025-05-20',
    updatedAt: '2025-05-20',
    category: 'サービスレビュー',
    categorySlug: 'brand-review',
    templateType: 'review',
    tags: ['家庭教師の銀河', '不登校', '高校受験', '個別指導'],
    readingTimeMin: 11,
  },
  {
    slug: 'attendance-system',
    title: '不登校でも出席扱いになる方法｜文科省通知から申請手順まで解説',
    description:
      '不登校の子が出席扱いになるための条件・申請方法・必要書類を分かりやすく解説。対応サービスも紹介。',
    publishedAt: '2025-05-20',
    updatedAt: '2025-05-20',
    category: '制度解説',
    categorySlug: 'solution',
    templateType: 'solution',
    tags: ['出席扱い', '不登校', '文科省', '制度'],
    readingTimeMin: 8,
    thumbnail: 'https://images.unsplash.com/photo-1525829528215-ffae12a76ac8?w=800&auto=format&fit=crop&q=80',
  },
  {
    slug: 'high-school-exam',
    title: '不登校でも高校受験できる？内申点・通信制高校・勉強の遅れ対策まとめ',
    description:
      '不登校でも高校受験・進学は可能。通信制高校の選び方・内申点の扱い・勉強の遅れ対策を解説。',
    publishedAt: '2025-05-20',
    updatedAt: '2025-05-20',
    category: '進路・受験',
    categorySlug: 'solution',
    templateType: 'solution',
    tags: ['高校受験', '不登校', '内申点', '通信制高校'],
    readingTimeMin: 9,
    thumbnail: 'https://images.unsplash.com/photo-1610484826625-ac2be7f1c8c1?w=800&auto=format&fit=crop&q=80',
  },
  {
    slug: 'adhd-learning',
    title: 'ADHDの子に合うオンライン学習サービス3選｜続けやすい学習方法を解説',
    description:
      'ADHDや学習障害のある不登校の子に向いているオンライン学習サービスを比較・解説。',
    publishedAt: '2025-05-20',
    updatedAt: '2025-05-20',
    category: '発達特性',
    categorySlug: 'guide',
    templateType: 'guide',
    tags: ['ADHD', '発達障害', '不登校', '学習'],
    readingTimeMin: 9,
    thumbnail: 'https://images.unsplash.com/photo-1637195141546-2469a5312504?w=800&auto=format&fit=crop&q=80',
  },
]

/** スラッグから記事を取得 */
export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

/** カテゴリスラッグで記事を絞り込み */
export function getArticlesByCategorySlug(categorySlug: string): Article[] {
  return articles.filter((a) => a.categorySlug === categorySlug)
}

/** テンプレート種別で記事を絞り込み */
export function getArticlesByTemplateType(templateType: string): Article[] {
  return articles.filter((a) => a.templateType === templateType)
}

/** 全スラッグを取得（generateStaticParams 用） */
export function getAllArticleSlugs(): string[] {
  return articles.map((a) => a.slug)
}
