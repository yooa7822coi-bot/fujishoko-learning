import Link from 'next/link'
import { CtaButton } from '@/components/ui/CtaButton'
import { ClassJapanBanner } from '@/components/ui/ClassJapanBanner'
import { StickyCta } from '@/components/ui/StickyCta'
import { Badge } from '@/components/ui/Badge'
import { ScoreCircle } from '@/components/ui/ScoreCircle'
import { FaqAccordion } from '@/components/review/FaqAccordion'
import { articles } from '@/data/articles'
import { services } from '@/data/services'
import { getAffiliateUrl, getCtaLabelByContext } from '@/lib/affiliateLinks'
import type { ServiceReview } from '@/types/review'

interface ReviewPageProps {
  review: ServiceReview
}

/** 星評価表示 */
function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating}点`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= rating ? 'text-amber-400' : 'text-gray-200'} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  )
}

/** セクション見出し */
function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 py-1 mb-5 scroll-mt-24"
    >
      {children}
    </h2>
  )
}

/**
 * CTA ブロック — 記事内の各ポイントで使い回す
 * label: ブロック上部に表示する誘導テキスト
 * primaryLabel: プライマリボタンの文言（省略時は自動生成）
 * secondaryLabel: セカンダリボタンの文言（省略時は「詳しい資料を無料で受け取る」）
 * showSecondary: セカンダリボタンを表示するか（デフォルト true）
 */
function CtaBlock({
  service,
  label,
  primaryLabel,
  secondaryLabel,
  showSecondary = true,
  bgClass = 'bg-emerald-50 border-emerald-200',
  labelClass = 'text-emerald-700',
}: {
  service: (typeof services)[0]
  label: string
  primaryLabel?: string
  secondaryLabel?: string
  showSecondary?: boolean
  bgClass?: string
  labelClass?: string
}) {
  return (
    <div className={`border rounded-2xl p-5 my-6 ${bgClass}`}>
      <p className={`text-center text-sm font-bold mb-3 ${labelClass}`}>{label}</p>
      <div className="flex flex-col gap-2">
        <CtaButton
          serviceId={service.id}
          serviceName={service.shortName}
          type="trial"
          ctaColor={service.ctaColor}
          ctaHoverColor={service.ctaHoverColor}
          label={primaryLabel}
        />
        {showSecondary && (
          <CtaButton
            serviceId={service.id}
            serviceName={service.shortName}
            type="document"
            ctaColor={service.ctaColor}
            ctaHoverColor={service.ctaHoverColor}
            variant="secondary"
            label={secondaryLabel}
            className={`${service.themeColor} border-current`}
          />
        )}
      </div>
      <p className="text-xs text-gray-400 text-center mt-2">
        ※ 本リンクはアフィリエイト広告を含みます
      </p>
    </div>
  )
}

const severityBadge = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-gray-100 text-gray-600 border-gray-200',
} as const

const severityLabel = { high: '重要', medium: '注意', low: '軽微' } as const

/** 他サービスへの内部リンク (/products/[slug] の canonical URL を使用) */
const serviceToProductPath: Record<string, string> = {
  surara: '/products/surara',
  'class-japan': '/products/class-japan',
  ginga: '/products/ginga',
}

export function ReviewPage({ review }: ReviewPageProps) {
  const service = services.find((s) => s.id === review.serviceId)
  if (!service) return null

  const otherServices = services.filter((s) => s.id !== review.serviceId)
  const relatedArticles = articles.filter((a) => a.slug !== review.slug).slice(0, 4)

  // コンテキスト別CTA文言
  const ctaLabels = {
    reviewTop:    getCtaLabelByContext('trial', service.shortName, 'review-top'),
    afterPricing: getCtaLabelByContext('trial', service.shortName, 'after-pricing'),
    afterMerits:  getCtaLabelByContext('trial', service.shortName, 'after-merits'),
    afterDemerit: getCtaLabelByContext('trial', service.shortName, 'after-merits'),
    afterReviews: getCtaLabelByContext('trial', service.shortName, 'after-reviews'),
    afterFaq:     getCtaLabelByContext('trial', service.shortName, 'after-faq'),
    articleEnd:   getCtaLabelByContext('trial', service.shortName, 'article-end'),
    docLabel:     getCtaLabelByContext('document', service.shortName, 'review-top'),
  }

  return (
    <>
      <article className="max-w-3xl mx-auto px-4 py-8">

        {/* ========================================================== */}
        {/* 目次（クイックリンク）                                        */}
        {/* ========================================================== */}
        <nav aria-label="目次" className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-8">
          <p className="text-xs font-bold text-gray-700 mb-2">📋 この記事の目次</p>
          <ol className="flex flex-col gap-1 text-xs text-emerald-700">
            {[
              ['#conclusion', '編集部の結論'],
              ['#basic-info', '基本情報'],
              ['#pricing', '料金・プラン'],
              ['#features', 'サービスの特徴'],
              ['#merits', 'メリット'],
              ['#demerits', 'デメリット・注意点'],
              ['#reviews', '口コミ・評判'],
              ['#suitable-for', 'おすすめの人'],
              ['#not-suitable', '向いていない人'],
              ['#comparison', '他社との比較'],
              ['#application', '申し込み手順'],
              ['#cancellation', '解約・注意点'],
              ['#faq', 'よくある質問'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* ========================================================== */}
        {/* 1. h1 + バッジ + 更新日                                      */}
        {/* ========================================================== */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-3">
            {service.badges.map((b) => (
              <Badge key={b} label={b} variant="primary" />
            ))}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-3">
            {review.metaTitle.split('｜')[0]}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
            <span>🗓 最終更新：{review.updatedAt}</span>
            <span>🔍 調査時点：{review.investigatedAt}</span>
          </div>
        </header>

        {/* ========================================================== */}
        {/* 2. 結論（+ 上部 CTA）（4）                                   */}
        {/* ========================================================== */}
        <section id="conclusion" className="mb-10">
          <SectionTitle id="conclusion">
            編集部の結論：{review.conclusion.verdict}
          </SectionTitle>
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-5 flex items-start gap-4">
            <ScoreCircle score={service.scores.overall} size="md" label="総合スコア" />
            <div className="flex-1">
              <p className="text-sm font-bold text-emerald-700 mb-2">
                {review.conclusion.recommended ? '✅ 編集部おすすめ' : '⚠️ 条件付きおすすめ'}
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">{review.conclusion.body}</p>
            </div>
          </div>

          {/* ★ 上部CTA（4） */}
          <CtaBlock
            service={service}
            label={`${service.shortName}を検討中の方へ`}
            primaryLabel={ctaLabels.reviewTop}
            secondaryLabel={ctaLabels.docLabel}
          />
        </section>

        {/* ========================================================== */}
        {/* 3. 基本情報                                                  */}
        {/* ========================================================== */}
        <section id="basic-info" className="mb-10">
          <SectionTitle id="basic-info">基本情報</SectionTitle>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <tbody>
                {review.basicInfo.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs w-32 sm:w-40 border-r border-gray-200 whitespace-nowrap">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-gray-700 text-xs leading-relaxed">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 4. 料金・プラン（+ 料金後CTA）（6）                           */}
        {/* ========================================================== */}
        <section id="pricing" className="mb-10">
          <SectionTitle id="pricing">料金・プラン</SectionTitle>
          <div className="flex flex-col gap-3 mb-3">
            {review.pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`border-2 rounded-2xl p-5 relative ${
                  plan.recommended
                    ? 'border-emerald-400 bg-emerald-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-0.5 rounded-full">
                    おすすめ
                  </span>
                )}
                <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                  <h3 className="font-bold text-gray-900 text-sm">{plan.name}</h3>
                  <div className="text-right">
                    <p className="font-bold text-lg text-gray-900">{plan.monthly}</p>
                    <p className="text-xs text-gray-500">入会金：{plan.enrollment}</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-0.5">
                  {plan.notes.map((note, i) => (
                    <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                      <span className="text-emerald-500 shrink-0">・</span>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 leading-relaxed bg-gray-50 border border-gray-200 rounded-lg p-3">
            ⚠️ {review.pricingNote}
          </p>

          {/* ★ 料金説明後CTA（6） */}
          <CtaBlock
            service={service}
            label="料金プランを確認したら、次のステップへ"
            primaryLabel={ctaLabels.afterPricing}
            bgClass="bg-blue-50 border-blue-200"
            labelClass="text-blue-700"
          />
        </section>

        {/* ========================================================== */}
        {/* 5. 特徴                                                      */}
        {/* ========================================================== */}
        <section id="features" className="mb-10">
          <SectionTitle id="features">サービスの特徴</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {review.features.map((f) => (
              <div
                key={f.title}
                className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3"
              >
                <span className="text-2xl shrink-0" aria-hidden="true">{f.icon}</span>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{f.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================== */}
        {/* 6. メリット（+ メリット後CTA）（5）                           */}
        {/* ========================================================== */}
        <section id="merits" className="mb-10">
          <SectionTitle id="merits">メリット・おすすめポイント</SectionTitle>
          <div className="flex flex-col gap-3">
            {review.merits.map((m, i) => (
              <div
                key={i}
                className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start gap-3"
              >
                <span className="shrink-0 w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{m.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{m.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ★ メリット後CTA（5） */}
          <CtaBlock
            service={service}
            label="これらのメリットが気になる方へ"
            primaryLabel={ctaLabels.afterMerits}
            showSecondary={false}
            bgClass="bg-gray-50 border-gray-200"
            labelClass="text-gray-700"
          />
        </section>

        {/* ========================================================== */}
        {/* 7. デメリット・注意点（+ 中部CTA）                            */}
        {/* ========================================================== */}
        <section id="demerits" className="mb-10">
          <SectionTitle id="demerits">デメリット・注意点</SectionTitle>
          <div className="flex flex-col gap-3">
            {review.demerits.map((d, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3">
                <span
                  className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded border whitespace-nowrap mt-0.5 ${severityBadge[d.severity]}`}
                >
                  {severityLabel[d.severity]}
                </span>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{d.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{d.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 中部 CTA（デメリット確認後） */}
        <CtaBlock
          service={service}
          label="デメリットも踏まえた上で、詳細を確認する"
          primaryLabel={ctaLabels.afterDemerit}
        />

        {/* ========================================================== */}
        {/* 8. 口コミ・評判（+ 口コミ後CTA）（7）                         */}
        {/* ========================================================== */}
        <section id="reviews" className="mb-10">
          <SectionTitle id="reviews">口コミ・評判</SectionTitle>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4 text-xs text-blue-700 leading-relaxed">
            📢 {review.reviewDisclaimer}
          </div>
          <div className="flex flex-col gap-4">
            {review.userReviews.map((r, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm" aria-hidden="true">
                      👤
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-xs">{r.nickname}</p>
                      {r.situation && (
                        <p className="text-xs text-gray-400">{r.situation}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-0.5">
                    <StarRating rating={r.rating} />
                    <p className="text-xs text-gray-400">{r.date}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{r.text}</p>
                <p className="text-xs text-gray-400 mt-2">出典：{r.source}</p>
              </div>
            ))}
          </div>

          {/* ★ 口コミ・評判後CTA（7） */}
          <CtaBlock
            service={service}
            label="口コミを参考に、実際に試してみませんか？"
            primaryLabel={ctaLabels.afterReviews}
            bgClass="bg-amber-50 border-amber-200"
            labelClass="text-amber-800"
          />
        </section>

        {/* ========================================================== */}
        {/* 9. こんな人におすすめ                                          */}
        {/* ========================================================== */}
        <section id="suitable-for" className="mb-10">
          <SectionTitle id="suitable-for">こんなご家庭におすすめ</SectionTitle>
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
            <ul className="flex flex-col gap-2">
              {review.suitableFor.map((s, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-800">
                  <span className="text-lg shrink-0" aria-hidden="true">{s.icon}</span>
                  <span>{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 10. 向いていない人                                            */}
        {/* ========================================================== */}
        <section id="not-suitable" className="mb-10">
          <SectionTitle id="not-suitable">こんな場合には向いていない可能性があります</SectionTitle>
          <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
            <ul className="flex flex-col gap-2">
              {review.notSuitableFor.map((n, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-red-400 shrink-0 font-bold mt-0.5" aria-hidden="true">✗</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 11. 他社サービスとの比較                                        */}
        {/* ========================================================== */}
        <section id="comparison" className="mb-10">
          <SectionTitle id="comparison">他社サービスとの比較</SectionTitle>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-4">
            <table className="min-w-[480px] w-full text-xs">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="sticky left-0 bg-gray-800 px-4 py-3 text-left font-semibold w-28">
                    比較項目
                  </th>
                  <th className="px-4 py-3 text-center font-semibold bg-emerald-800">
                    {service.shortName}（本記事）
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">他サービス</th>
                </tr>
              </thead>
              <tbody>
                {review.competitorPoints.map((cp, i) => (
                  <tr key={cp.label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="sticky left-0 px-4 py-3 font-medium text-gray-700 bg-inherit border-r border-gray-200">
                      {cp.label}
                    </td>
                    <td className="px-4 py-3 text-center font-medium text-emerald-700 bg-emerald-50/40">
                      {cp.thisService}
                    </td>
                    <td className="px-4 py-3 text-center text-gray-600">{cp.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-2">
            {otherServices.map((s) => (
              <Link
                key={s.id}
                href={serviceToProductPath[s.id] ?? `/products/${s.id}`}
                className="text-xs text-emerald-700 border border-emerald-300 bg-emerald-50 rounded-full px-3 py-1.5 hover:bg-emerald-100 transition-colors"
              >
                {s.shortName}の詳細を見る →
              </Link>
            ))}
            <Link
              href="/comparison"
              className="text-xs text-gray-600 border border-gray-300 bg-gray-50 rounded-full px-3 py-1.5 hover:bg-gray-100 transition-colors"
            >
              3サービス全比較表を見る →
            </Link>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 12. 申し込み手順                                              */}
        {/* ========================================================== */}
        <section id="application" className="mb-10">
          <SectionTitle id="application">申し込み手順（ステップ解説）</SectionTitle>
          <div className="flex flex-col gap-4">
            {review.applicationSteps.map((step) => (
              <div key={step.num} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4">
                <div className="shrink-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-600 text-white font-bold text-sm">
                    {step.num}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{step.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{step.body}</p>
                  {step.tip && (
                    <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-3 py-1.5 leading-relaxed mt-2">
                      💡 {step.tip}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 申し込み手順直後にCTAを配置 */}
          <div className="mt-5 text-center">
            <a
              href={getAffiliateUrl(service.id, 'trial')}
              rel="nofollow noopener sponsored"
              target="_blank"
              data-service={service.id}
              data-cta-type="trial"
              data-position="after-steps"
              className={`inline-flex items-center gap-2 text-white font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md hover:shadow-lg active:scale-95 ${service.ctaColor} ${service.ctaHoverColor}`}
            >
              {service.shortName}の公式サイトで申し込みを確認する →
            </a>
            <p className="text-xs text-gray-400 mt-1.5">※ アフィリエイト広告を含みます</p>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 13. 解約・注意点                                              */}
        {/* ========================================================== */}
        <section id="cancellation" className="mb-10">
          <SectionTitle id="cancellation">解約・退会の注意点</SectionTitle>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
            <ul className="flex flex-col gap-2">
              {review.cancellationNotes.map((note, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-amber-500 shrink-0 font-bold mt-0.5" aria-hidden="true">⚠</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 14. よくある質問（+ FAQ後CTA）（8）                           */}
        {/* ========================================================== */}
        <section id="faq" className="mb-10">
          <SectionTitle id="faq">{service.shortName}に関するよくある質問</SectionTitle>
          <FaqAccordion faqs={review.faqs} />

          {/* ★ FAQ後CTA（8） */}
          <div className="mt-5 bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-3">
            <p className="text-sm text-gray-700 flex-1">
              疑問が解消できたら、{service.shortName}の詳細を確認してみましょう。
            </p>
            <a
              href={getAffiliateUrl(service.id, 'trial')}
              rel="nofollow noopener sponsored"
              target="_blank"
              data-service={service.id}
              data-cta-type="trial"
              data-position="after-faq"
              className={`shrink-0 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition-all active:scale-95 ${service.ctaColor} ${service.ctaHoverColor}`}
            >
              {ctaLabels.afterFaq} →
            </a>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 15. 下部CTA（9）                                            */}
        {/* ========================================================== */}
        <section id="cta" className="mb-10">
          <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-6 text-center text-white">
            <p className="text-xs text-emerald-200 mb-2">申し込み前に詳細を確認する</p>
            <h2 className="text-lg font-bold mb-3">
              {service.shortName}の公式サイトで詳細を見る
            </h2>
            <p className="text-xs text-emerald-100 leading-relaxed mb-5">
              お子さんに合うかどうかは、実際に使ってみないとわかりません。
              <br />
              まずは公式サイトで料金・無料体験の詳細をご確認ください。
            </p>
            <div className="flex flex-col gap-2 max-w-sm mx-auto">
              <a
                href={getAffiliateUrl(service.id, 'trial')}
                rel="nofollow noopener sponsored"
                target="_blank"
                data-service={service.id}
                data-cta-type="trial"
                data-position="article-end"
                className={`block text-center text-white py-4 px-4 rounded-xl font-bold text-base transition-all shadow-md hover:shadow-lg active:scale-95 ${service.ctaColor} ${service.ctaHoverColor}`}
              >
                {ctaLabels.articleEnd} →
              </a>
              <a
                href={service.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-emerald-200 hover:text-white underline"
              >
                {service.name}の公式サイトを確認する ↗
              </a>
            </div>
            <p className="text-xs text-emerald-300 mt-4">
              ※ 本リンクはアフィリエイト広告を含みます
            </p>
          </div>
        </section>

        {/* クラスジャパン バナー広告（詳細ページ） */}
        {service.id === 'class-japan' && (
          <div className="flex justify-center my-6">
            <ClassJapanBanner type="square" />
          </div>
        )}

        {/* ========================================================== */}
        {/* 16. 関連記事                                                 */}
        {/* ========================================================== */}
        <section id="related-articles" className="mb-6">
          <SectionTitle id="related-articles">関連記事・合わせて読みたい</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/${article.slug}`}
                className="group block bg-white border border-gray-200 rounded-xl p-4 hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <span className="text-xs text-emerald-600 font-medium mb-1 block">
                  {article.category}
                </span>
                <h3 className="font-bold text-gray-900 text-sm leading-snug group-hover:text-emerald-700 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1.5 line-clamp-2">{article.description}</p>
              </Link>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Link
              href="/ranking"
              className="inline-block bg-gray-100 text-gray-700 text-sm font-bold px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors"
            >
              ランキングページに戻る →
            </Link>
          </div>
        </section>

        {/* 記事下部 免責・更新情報 */}
        <div className="border-t border-gray-200 pt-4 mt-4 text-xs text-gray-400 leading-relaxed">
          <p>
            本記事の情報は{review.investigatedAt}時点のものです。料金・サービス内容は変更される場合があります。
            必ず各公式サイトで最新情報をご確認ください。
          </p>
          <p className="mt-1">最終更新：{review.updatedAt}</p>
        </div>
      </article>

      {/* ★ スマホ用固定CTA（10） — モバイルのみ表示、400px スクロール後に出現 */}
      <StickyCta
        serviceId={service.id}
        serviceName={service.shortName}
        ctaColor={service.ctaColor}
        showAfterPx={400}
        primaryType="trial"
      />
    </>
  )
}
