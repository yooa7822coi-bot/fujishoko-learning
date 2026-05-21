import { services } from '@/data/services'
import { siteConfig } from '@/data/site'
import { CtaButton } from '@/components/ui/CtaButton'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'

const rankMedals = ['🥇', '🥈', '🥉']
const rankBorderColors = [
  'border-yellow-400 shadow-yellow-100',
  'border-gray-300 shadow-gray-100',
  'border-amber-600 shadow-amber-50',
]
const rankBgColors = ['bg-yellow-50', 'bg-gray-50', 'bg-amber-50']
const rankLabelColors = ['text-yellow-700 bg-yellow-100', 'text-gray-600 bg-gray-100', 'text-amber-700 bg-amber-100']

export function RankingSection() {
  return (
    <section id="ranking" className="bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="おすすめランキング"
          title="不登校の子におすすめ オンライン学習サービス3選"
          subtitle="悩み・目的別におすすめ度を評価しています。絶対的な順位ではなく「どの悩みに強いか」で判断してください。"
        />

        {/* 注意書き */}
        <div className="mb-6 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 leading-relaxed">
          <span className="font-semibold">⚠️ 掲載情報について：</span>
          料金・サービス内容は{siteConfig.lastConfirmedAt}時点の情報です。変動する場合がありますので、必ず公式サイトをご確認ください。
        </div>

        <div className="flex flex-col gap-6">
          {services.map((service, i) => (
            <article
              key={service.id}
              id={`ranking-${service.id}`}
              className={`border-2 rounded-2xl overflow-hidden shadow-md ${rankBorderColors[i]}`}
            >
              {/* ランクヘッダー */}
              <div className={`px-5 py-3 flex items-center gap-3 ${rankBgColors[i]} border-b border-gray-200`}>
                <span className="text-2xl" aria-hidden="true">
                  {rankMedals[i]}
                </span>
                <div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${rankLabelColors[i]}`}>
                    {service.rankLabel}
                  </span>
                </div>
              </div>

              <div className="p-5 bg-white">
                {/* サービス名・タグライン */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">{service.name}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{service.tagline}</p>
                  </div>
                  <div
                    className={`shrink-0 w-12 h-12 rounded-xl ${service.bgColor} flex items-center justify-center font-bold text-sm ${service.themeColor}`}
                  >
                    {service.logoText.slice(0, 2)}
                  </div>
                </div>

                {/* バッジ */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.badges.map((b) => (
                    <Badge key={b} label={b} variant="primary" size="sm" />
                  ))}
                </div>

                {/* おすすめ理由 */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <p className="text-xs font-bold text-gray-700 mb-2">⭐ おすすめ理由</p>
                  <ul className="flex flex-col gap-1.5">
                    {service.strengths.map((s) => (
                      <li key={s} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 料金 */}
                <div className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3 mb-4 text-sm">
                  <div>
                    <span className="text-gray-500 text-xs">月額料金（目安）</span>
                    <p className="font-bold text-gray-900">{service.pricing.monthly}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-500 text-xs">無料体験</span>
                    <p className="font-bold text-emerald-600">{service.pricing.trialLabel}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-4">
                  ※ {service.pricing.note}（{service.pricing.confirmedAt}確認）
                </p>

                {/* CTA */}
                <div className="flex flex-col gap-2">
                  <CtaButton
                    serviceId={service.id}
                    serviceName={service.shortName}
                    type="trial"
                    ctaColor={service.ctaColor}
                    ctaHoverColor={service.ctaHoverColor}
                  />
                  <CtaButton
                    serviceId={service.id}
                    serviceName={service.shortName}
                    type="document"
                    ctaColor={service.ctaColor}
                    ctaHoverColor={service.ctaHoverColor}
                    variant="secondary"
                    className={`${service.themeColor} border-current`}
                  />
                </div>

                {/* 詳細へのリンク */}
                <p className="text-center mt-3">
                  <a
                    href={`#service-${service.id}`}
                    className="text-xs text-gray-400 hover:text-gray-600 underline"
                  >
                    {service.shortName}の詳細・デメリットを見る ↓
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
