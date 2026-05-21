import { services } from '@/data/services'
import { CtaButton } from '@/components/ui/CtaButton'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { getCtaLabelByContext } from '@/lib/affiliateLinks'

export function ServiceDetails() {
  return (
    <section className="bg-gray-50 py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="サービス別詳細"
          title="各サービスの特徴・料金・デメリットを詳しく解説"
          subtitle="メリットだけでなくデメリット・向いていないケースも正直に掲載しています。"
        />

        <div className="flex flex-col gap-12">
          {services.map((service, i) => (
            <article key={service.id} id={`service-${service.id}`}>
              {/* サービスヘッダー */}
              <div className={`${service.bgColor} border-2 ${service.borderColor} rounded-2xl p-5 mb-4`}>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-500">0{i + 1}</span>
                      <h2 className="text-xl font-bold text-gray-900">{service.name}</h2>
                    </div>
                    <p className="text-sm text-gray-600">{service.tagline}</p>
                  </div>
                  <div
                    className={`shrink-0 w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center font-bold ${service.themeColor}`}
                  >
                    {service.logoText.slice(0, 2)}
                  </div>
                </div>

                {/* バッジ */}
                <div className="flex flex-wrap gap-1.5">
                  {service.badges.map((b) => (
                    <Badge key={b} label={b} variant="primary" />
                  ))}
                </div>
              </div>

              {/* 本文 */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                {/* 説明文 */}
                <p className="text-sm text-gray-700 leading-relaxed mb-5">{service.description}</p>

                {/* こんな子におすすめ */}
                <div className="mb-5">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    ✅ こんなお子さん・ご家庭におすすめ
                  </h3>
                  <ul className="flex flex-col gap-1.5">
                    {service.strengths.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-emerald-500 shrink-0 mt-0.5">◎</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 料金ボックス */}
                <div className="bg-gray-50 rounded-xl p-4 mb-5">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">💰 料金・体験情報</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm mb-2">
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">月額料金（目安）</p>
                      <p className="font-bold text-gray-900">{service.pricing.monthly}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">入会金</p>
                      <p className="font-bold text-gray-900">{service.pricing.enrollment}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-gray-500 mb-0.5">無料体験</p>
                      <p className="font-bold text-emerald-600">{service.pricing.trialLabel}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    ※ {service.pricing.note}（{service.pricing.confirmedAt}確認）
                  </p>

                  {/* ★ 料金説明後CTA（6）*/}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <CtaButton
                      serviceId={service.id}
                      serviceName={service.shortName}
                      type="trial"
                      ctaColor={service.ctaColor}
                      ctaHoverColor={service.ctaHoverColor}
                      label={getCtaLabelByContext('trial', service.shortName, 'after-pricing')}
                    />
                    <p className="text-xs text-gray-400 text-center mt-1.5">
                      ※ アフィリエイト広告を含みます
                    </p>
                  </div>
                </div>

                {/* メリット・デメリット */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div className="bg-emerald-50 rounded-xl p-4">
                    <h3 className="text-sm font-bold text-emerald-700 mb-2">✅ メリット</h3>
                    <ul className="flex flex-col gap-1.5">
                      {service.strengths.map((s) => (
                        <li key={s} className="text-xs text-gray-700 flex items-start gap-1.5">
                          <span className="text-emerald-500 shrink-0">+</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-amber-50 rounded-xl p-4">
                    <h3 className="text-sm font-bold text-amber-700 mb-2">⚠️ デメリット・注意点</h3>
                    <ul className="flex flex-col gap-1.5">
                      {service.weaknesses.map((w) => (
                        <li key={w} className="text-xs text-gray-700 flex items-start gap-1.5">
                          <span className="text-amber-500 shrink-0">!</span>
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 向いていない方 */}
                <div className="bg-red-50 rounded-xl p-4 mb-5">
                  <h3 className="text-sm font-bold text-red-700 mb-2">
                    ✗ こんな場合は向いていない可能性があります
                  </h3>
                  <ul className="flex flex-col gap-1">
                    {service.notSuitableFor.map((n) => (
                      <li key={n} className="text-xs text-gray-700 flex items-start gap-1.5">
                        <span className="text-red-400 shrink-0">×</span>
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 基本情報 */}
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 bg-gray-50 rounded-lg p-3 mb-5">
                  <div>
                    <span className="text-gray-400">対象学年：</span>
                    <span className="font-medium">{service.targetGrades}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">学習形式：</span>
                    <span className="font-medium">{service.format}</span>
                  </div>
                </div>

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

                {/* 公式サイトリンク */}
                <p className="text-center mt-3">
                  <a
                    href={service.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-400 hover:text-gray-600 underline"
                  >
                    {service.name}の公式サイトを確認する ↗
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
