import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ScoreCircle } from '@/components/ui/ScoreCircle'
import { ScoreBar } from '@/components/ui/ScoreBar'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { CtaButton } from '@/components/ui/CtaButton'
import { ComparisonTable } from '@/components/sections/ComparisonTable'
import { TargetGuide } from '@/components/ranking/TargetGuide'
import { CtaSection } from '@/components/sections/CtaSection'
import { ArticlesSection } from '@/components/sections/ArticlesSection'
import { services } from '@/data/services'
import { siteConfig } from '@/data/site'
import { SCORE_LABELS } from '@/types/service'
import type { ServiceScores } from '@/types/service'
import { generateWebPageJsonLd, generateBreadcrumbJsonLd } from '@/lib/structuredData'

const PAGE_TITLE = 'すらら・クラスジャパン・家庭教師の銀河 徹底比較2025｜不登校の子におすすめのオンライン学習'
const PAGE_DESCRIPTION =
  'すらら・クラスジャパン小中学園・家庭教師の銀河を料金・出席扱い・発達特性対応・高校受験サポートなど10項目で徹底比較。お子さんの状況に合ったサービス選びをサポートします。'
const PAGE_URL = `${siteConfig.url}/comparison`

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
  { label: 'サービス比較' },
]

const scoreKeys = (Object.keys(SCORE_LABELS) as Array<keyof ServiceScores>).filter(
  (k) => k !== 'overall',
)

const categoryComparisons = [
  {
    id: 'attendance',
    title: '出席扱い制度への対応',
    icon: '📋',
    points: [
      {
        serviceId: 'surara',
        summary: '対応あり（学校への申請サポート付き）',
        detail:
          '文部科学省の通知に基づく出席扱い申請に対応。学校・教育委員会との調整をサポートしてくれる。ただし、最終的な可否は学校判断のため事前相談が必要。',
        verdict: 'yes' as const,
      },
      {
        serviceId: 'class-japan',
        summary: '最も充実した申請サポートあり',
        detail:
          '民間フリースクールとして出席扱い申請のサポートが最も充実。居場所機能も兼ねており、「学校に行けないが出席記録を残したい」ご家庭に特に向いている。',
        verdict: 'yes' as const,
      },
      {
        serviceId: 'ginga',
        summary: '出席扱いには非対応',
        detail:
          '家庭教師型のサービスのため、出席扱い制度の適用外。出席扱いよりも「学力向上・受験対策」を優先するご家庭向け。',
        verdict: 'no' as const,
      },
    ],
  },
  {
    id: 'exam',
    title: '高校受験サポート',
    icon: '🎓',
    points: [
      {
        serviceId: 'surara',
        summary: '基礎学力固めに活用可能',
        detail:
          '無学年式AIで中学範囲の基礎を体系的に学べるが、受験特化カリキュラムではない。受験直前には別途対策が必要な場合がある。',
        verdict: 'partial' as const,
      },
      {
        serviceId: 'class-japan',
        summary: '受験対策カリキュラムなし',
        detail:
          '居場所・出席扱いに特化したサービスのため、高校受験対策カリキュラムはない。受験を目指す場合は別サービスの併用が必要。',
        verdict: 'no' as const,
      },
      {
        serviceId: 'ginga',
        summary: '最も充実した受験専門サポート',
        detail:
          '不登校専門の家庭教師が受験を見据えた個別カリキュラムを設計。高校進学を本格的に目指すご家庭に最もおすすめ。',
        verdict: 'yes' as const,
      },
    ],
  },
  {
    id: 'cost',
    title: '料金・コスト',
    icon: '💰',
    points: [
      {
        serviceId: 'surara',
        summary: '月額8,228円〜（入会金別）',
        detail:
          '月額費用が3サービス中最も明確で抑えめ。ただし別途入会金（11,000円）が必要。無料体験で試してから検討できる。',
        verdict: 'yes' as const,
      },
      {
        serviceId: 'class-japan',
        summary: '月額11,000円〜（プランにより変動）',
        detail:
          '月額は3サービス中最も高め。フリースクールとしての居場所機能・出席扱いサポートが含まれると考えると、ニーズ次第でコスパは高い。',
        verdict: 'partial' as const,
      },
      {
        serviceId: 'ginga',
        summary: '個別見積もり（要問い合わせ）',
        detail:
          '完全個別見積もりのため事前に費用感が把握しにくい。まず無料相談で見積もりを取ることを強くおすすめ。家庭教師型のためコストは高めになる可能性がある。',
        verdict: 'no' as const,
      },
    ],
  },
]

const verdictStyles = {
  yes: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  partial: 'bg-amber-50 border-amber-200 text-amber-700',
  no: 'bg-red-50 border-red-200 text-red-600',
} as const

const verdictLabels = {
  yes: '◎ 強み',
  partial: '△ 部分対応',
  no: '✗ 非対応',
} as const

export default function ComparisonPage() {
  const webPageJsonLd = generateWebPageJsonLd(PAGE_TITLE, PAGE_DESCRIPTION, PAGE_URL)
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(
    [{ label: 'トップ', href: '/' }, { label: 'サービス比較' }],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <Header />

      <Breadcrumb items={breadcrumbItems} />

      <main>
        {/* 1. ページタイトル・導入文 */}
        <section className="bg-gradient-to-b from-indigo-50 to-white py-10 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4">
              2025年最新版 徹底比較
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-4">
              不登校向けオンライン学習
              <br />
              <span className="text-indigo-600">3サービス 徹底比較</span>
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xl mx-auto mb-6">
              すらら・クラスジャパン小中学園・家庭教師の銀河を料金・出席扱い・高校受験サポートなど多角的に比較。
              お子さんの状況に合ったサービスを選ぶための完全ガイドです。
            </p>

            {/* クイックリンク */}
            <div className="flex flex-wrap justify-center gap-2 text-xs">
              {[
                { href: '#score-comparison', label: 'スコア比較' },
                { href: '#comparison', label: '機能比較表' },
                { href: '#category', label: 'カテゴリ別比較' },
                { href: '#target-guide', label: 'ターゲット別' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full hover:border-indigo-400 hover:text-indigo-700 transition-colors shadow-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 2. クイック比較カード（総合スコア一覧） */}
        <section id="score-comparison" className="bg-white py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <SectionHeader
              badge="総合評価"
              title="3サービス 総合スコア一覧"
              subtitle="編集部が独自に設定した10項目の評価スコアを比較します。スコアは1.0〜5.0（0.5刻み）です。"
            />

            {/* 総合スコアカード */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`border-2 rounded-2xl overflow-hidden shadow-sm ${service.borderColor}`}
                >
                  <div className={`${service.bgColor} px-4 py-3 flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-9 h-9 rounded-lg ${service.bgColor} border ${service.borderColor} flex items-center justify-center font-bold text-xs ${service.themeColor}`}
                      >
                        {service.logoText.slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-xs">{service.shortName}</p>
                        <p className="text-xs text-gray-500">第{service.rank}位</p>
                      </div>
                    </div>
                    <ScoreCircle score={service.scores.overall} label="" size="sm" />
                  </div>
                  <div className="bg-white p-3">
                    {scoreKeys.map((key) => (
                      <ScoreBar
                        key={key}
                        label={SCORE_LABELS[key]}
                        score={service.scores[key]}
                        size="sm"
                      />
                    ))}
                    <div className="mt-3">
                      <CtaButton
                        serviceId={service.id}
                        serviceName={service.shortName}
                        type="trial"
                        ctaColor={service.ctaColor}
                        ctaHoverColor={service.ctaHoverColor}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* スコア横断比較テーブル */}
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-2">
              <table className="min-w-[480px] w-full text-xs">
                <thead>
                  <tr className="bg-gray-800 text-white">
                    <th className="sticky left-0 bg-gray-800 px-4 py-3 text-left font-semibold w-28">
                      評価項目
                    </th>
                    {services.map((s) => (
                      <th key={s.id} className="px-4 py-3 text-center font-semibold">
                        {s.shortName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(Object.keys(SCORE_LABELS) as Array<keyof ServiceScores>).map((key, ri) => (
                    <tr key={key} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="sticky left-0 px-4 py-2.5 font-medium text-gray-700 bg-inherit border-r border-gray-200">
                        {SCORE_LABELS[key]}
                      </td>
                      {(() => {
                        const maxScore = Math.max(...services.map((sv) => sv.scores[key]))
                        return services.map((s) => {
                          const score = s.scores[key]
                          const pct = (score / 5) * 100
                          const color =
                            pct >= 80
                              ? 'text-emerald-600 font-bold'
                              : pct >= 60
                                ? 'text-amber-600 font-bold'
                                : 'text-red-500 font-bold'
                          return (
                            <td key={s.id} className="px-4 py-2.5 text-center">
                              <span className={color}>{score.toFixed(1)}</span>
                              {score === maxScore && (
                                <span className="ml-1 text-emerald-500 text-xs">★</span>
                              )}
                            </td>
                          )
                        })
                      })()}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400">★ = 各項目最高スコア / スコアは編集部による評価（1.0〜5.0）</p>
          </div>
        </section>

        {/* 3. 機能比較表 */}
        <ComparisonTable />

        {/* 4. カテゴリ別詳細比較 */}
        <section id="category" className="bg-white py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <SectionHeader
              badge="カテゴリ別比較"
              title="重要テーマ別 詳細比較"
              subtitle="出席扱い・高校受験・料金という3つの重要テーマで各サービスを詳しく比較します。"
            />

            <div className="flex flex-col gap-6">
              {categoryComparisons.map((cat) => (
                <div key={cat.id} className="border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 flex items-center gap-2">
                    <span className="text-xl" aria-hidden="true">{cat.icon}</span>
                    <h3 className="font-bold text-gray-900 text-sm">{cat.title}</h3>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {cat.points.map((point) => {
                      const service = services.find((s) => s.id === point.serviceId)
                      if (!service) return null
                      return (
                        <div key={point.serviceId} className="p-4 flex items-start gap-4">
                          <div
                            className={`shrink-0 w-10 h-10 rounded-xl ${service.bgColor} flex items-center justify-center font-bold text-xs ${service.themeColor}`}
                          >
                            {service.logoText.slice(0, 2)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <p className="font-bold text-gray-900 text-xs">{service.shortName}</p>
                              <span
                                className={`inline-block text-xs px-2 py-0.5 rounded border ${verdictStyles[point.verdict]}`}
                              >
                                {verdictLabels[point.verdict]}
                              </span>
                            </div>
                            <p className="text-xs font-medium text-gray-700 mb-0.5">{point.summary}</p>
                            <p className="text-xs text-gray-500 leading-relaxed">{point.detail}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ターゲット別おすすめ */}
        <TargetGuide />

        {/* 6. 関連記事 */}
        <ArticlesSection />

        {/* 7. CTAボタン */}
        <CtaSection />
      </main>

      <Footer />
    </>
  )
}
