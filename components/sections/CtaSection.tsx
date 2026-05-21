import { services } from '@/data/services'
import { CtaButton } from '@/components/ui/CtaButton'
import { siteConfig } from '@/data/site'

export function CtaSection() {
  return (
    <section id="cta-summary" className="bg-trust py-16 px-4 text-white">
      <div className="max-w-3xl mx-auto">
        {/* まとめ見出し */}
        <div className="text-center mb-10">
          <p className="inline-block bg-white/20 text-white text-xs font-medium px-4 py-2 rounded-full mb-4">
            まとめ
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-4">
            不登校でも、学びの選択肢は
            <br />
            <span className="text-emerald-300">必ずあります。</span>
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed max-w-xl mx-auto">
            焦らなくて大丈夫です。まずは無料体験でお子さんに合うサービスを探してみてください。
            3つのサービスすべてに無料体験があります。
          </p>
        </div>

        {/* CTA3連 */}
        <div className="flex flex-col gap-6 mb-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white/10 rounded-2xl p-5 border border-white/20 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-1">
                <div
                  className={`w-10 h-10 rounded-xl ${service.bgColor} flex items-center justify-center font-bold text-xs ${service.themeColor}`}
                >
                  {service.logoText.slice(0, 2)}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{service.name}</p>
                  <p className="text-xs text-gray-300">{service.rankLabel}</p>
                </div>
              </div>
              <p className="text-xs text-gray-300 mb-4 leading-relaxed">{service.tagline}</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <CtaButton
                  serviceId={service.id}
                  serviceName={service.shortName}
                  type="trial"
                  ctaColor={service.ctaColor}
                  ctaHoverColor={service.ctaHoverColor}
                  className="sm:flex-1"
                />
                <CtaButton
                  serviceId={service.id}
                  serviceName={service.shortName}
                  type="document"
                  ctaColor={service.ctaColor}
                  ctaHoverColor={service.ctaHoverColor}
                  variant="secondary"
                  className={`${service.themeColor} border-current sm:flex-1`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* 免責 */}
        <div className="text-center text-xs text-gray-400 leading-relaxed">
          <p>
            ※ 掲載情報は{siteConfig.lastConfirmedAt}確認時点のものです。
            料金・サービス内容は変更される場合があります。
            <br />
            必ず各公式サイトで最新情報をご確認ください。
          </p>
        </div>
      </div>
    </section>
  )
}
