import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { RankingCard } from '@/components/ranking/RankingCard'
import { EvaluationCriteria } from '@/components/ranking/EvaluationCriteria'
import { TargetGuide } from '@/components/ranking/TargetGuide'
import { SelectionGuide } from '@/components/ranking/SelectionGuide'
import { ComparisonTable } from '@/components/sections/ComparisonTable'
import { FaqSection } from '@/components/sections/FaqSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { ArticlesSection } from '@/components/sections/ArticlesSection'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { services } from '@/data/services'
import { faqs } from '@/data/faqs'
import { siteConfig } from '@/data/site'
import {
  generateFaqJsonLd,
  generateItemListJsonLd,
  generateWebPageJsonLd,
  generateBreadcrumbJsonLd,
} from '@/lib/structuredData'

const PAGE_TITLE = '不登校の子におすすめ オンライン学習ランキング2025｜すらら・クラスジャパン・銀河を徹底比較'
const PAGE_DESCRIPTION =
  '不登校・登校しぶりの小中学生向けオンライン学習サービスをランキング形式で徹底比較。すらら・クラスジャパン小中学園・家庭教師の銀河を料金・出席扱い・発達特性対応など10項目で評価。無料体験情報も掲載。'
const PAGE_URL = `${siteConfig.url}/ranking`

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
}

const breadcrumbItems = [
  { label: 'トップ', href: '/' },
  { label: 'ランキング' },
]

export default function RankingPage() {
  const faqJsonLd = generateFaqJsonLd(faqs)
  const itemListJsonLd = generateItemListJsonLd(services)
  const webPageJsonLd = generateWebPageJsonLd(PAGE_TITLE, PAGE_DESCRIPTION, PAGE_URL)
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(
    [{ label: 'トップ', href: '/' }, { label: 'ランキング' }],
    siteConfig.url,
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <Header />

      <Breadcrumb items={breadcrumbItems} />

      <main>
        {/* 1. ページタイトル・導入文 */}
        <section className="bg-gradient-to-b from-emerald-50 to-white py-10 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4">
              2025年最新版 編集部独自調査
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-4">
              不登校の子におすすめ
              <br />
              <span className="text-emerald-600">オンライン学習ランキング</span>
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xl mx-auto mb-6">
              すらら・クラスジャパン小中学園・家庭教師の銀河を、出席扱い対応・発達特性・高校受験サポートなど
              <strong>10項目</strong>で徹底評価。お子さんに最適なサービスを選ぶための完全ガイドです。
            </p>

            {/* クイックリンク */}
            <div className="flex flex-wrap justify-center gap-2 text-xs">
              {[
                { href: '#evaluation-criteria', label: '評価基準' },
                { href: '#rank-1', label: '1位：すらら' },
                { href: '#rank-2', label: '2位：クラスジャパン' },
                { href: '#rank-3', label: '3位：銀河' },
                { href: '#comparison', label: '比較表' },
                { href: '#target-guide', label: 'ターゲット別' },
                { href: '#selection-guide', label: '選び方' },
                { href: '#faq', label: 'FAQ' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full hover:border-emerald-400 hover:text-emerald-700 transition-colors shadow-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 編集方針・注意書き */}
        <div className="bg-blue-50 border-t border-b border-blue-100 py-3 px-4">
          <p className="max-w-3xl mx-auto text-xs text-blue-700 text-center leading-relaxed">
            📢 本ランキングは編集部が独自に調査・評価したものです。アフィリエイト報酬が発生する場合がありますが、評価の公平性を保つよう努めています。料金は{siteConfig.lastConfirmedAt}時点の情報です。
          </p>
        </div>

        {/* 3. 評価基準 */}
        <EvaluationCriteria />

        {/* 4〜7. ランキングカード（評価スコア・おすすめポイント・デメリット含む） */}
        <section id="ranking" className="bg-white py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <SectionHeader
              badge="おすすめランキングTOP3"
              title="編集部が選ぶ おすすめサービスTOP3"
              subtitle="10項目の評価スコアをもとに、不登校の子に最適なサービスをランキング形式でご紹介します。"
            />
            <div className="flex flex-col gap-8">
              {services.map((service) => (
                <RankingCard key={service.id} service={service} rank={service.rank} />
              ))}
            </div>
          </div>
        </section>

        {/* 8. 比較表 */}
        <ComparisonTable />

        {/* 9. ターゲット別おすすめ */}
        <TargetGuide />

        {/* 10. 失敗しない選び方 */}
        <SelectionGuide />

        {/* 11. よくある質問 */}
        <FaqSection />

        {/* 13. 関連記事 */}
        <ArticlesSection />

        {/* 12. CTAボタン */}
        <CtaSection />
      </main>

      <Footer />
    </>
  )
}
