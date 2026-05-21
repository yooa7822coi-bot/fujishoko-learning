import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { TroubleSection } from '@/components/sections/TroubleSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { RankingSection } from '@/components/sections/RankingSection'
import { ComparisonTable } from '@/components/sections/ComparisonTable'
import { SystemExplainer } from '@/components/sections/SystemExplainer'
import { SelectGuide } from '@/components/sections/SelectGuide'
import { ServiceDetails } from '@/components/sections/ServiceDetails'
import { ReviewSection } from '@/components/sections/ReviewSection'
import { FaqSection } from '@/components/sections/FaqSection'
import { ArticlesSection } from '@/components/sections/ArticlesSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { faqs } from '@/data/faqs'
import { services } from '@/data/services'
import { siteConfig } from '@/data/site'
import {
  generateFaqJsonLd,
  generateItemListJsonLd,
  generateWebPageJsonLd,
  generateWebSiteJsonLd,
} from '@/lib/structuredData'

export const metadata: Metadata = {
  title: '不登校の子におすすめ オンライン学習3選比較｜出席扱い・勉強の遅れ・高校受験対応',
  description:
    '不登校・登校しぶりの小学生・中学生向けに、すらら・クラスジャパン小中学園・家庭教師の銀河を出席扱い・発達特性・高校受験対策の観点で比較。料金・無料体験・特徴をわかりやすく解説。',
  alternates: {
    canonical: siteConfig.url,
  },
}

export default function HomePage() {
  const faqJsonLd = generateFaqJsonLd(faqs)
  const itemListJsonLd = generateItemListJsonLd(services)
  const webPageJsonLd = generateWebPageJsonLd(
    siteConfig.title,
    siteConfig.description,
    siteConfig.url,
  )
  const webSiteJsonLd = generateWebSiteJsonLd(
    siteConfig.name,
    siteConfig.url,
    siteConfig.description,
  )

  return (
    <>
      {/* 構造化データ（JSON-LD） */}
      {/* WebSite: サイト全体の識別 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      {/* FAQPage: よくある質問 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* ItemList: ランキング一覧 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      {/* WebPage: ページ情報 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      {/* ページ本体 */}
      <Header />

      <main>
        {/* 1. ファーストビュー */}
        <HeroSection />

        {/* 2. 悩み共感セクション */}
        <TroubleSection />

        {/* 3. このサイトで分かること */}
        <AboutSection />

        {/* 4. 出席扱い制度の解説 */}
        <SystemExplainer />

        {/* 5. おすすめランキング */}
        <RankingSection />

        {/* 6. 比較表 */}
        <ComparisonTable />

        {/* 7. 選び方ガイド */}
        <SelectGuide />

        {/* 8. サービス別詳細 */}
        <ServiceDetails />

        {/* 9. 口コミ・評判への導線 */}
        <ReviewSection />

        {/* 10. よくある質問 */}
        <FaqSection />

        {/* 11. 最新記事一覧 */}
        <ArticlesSection />

        {/* 12. CTAセクション */}
        <CtaSection />
      </main>

      {/* 13. フッター */}
      <Footer />
    </>
  )
}
