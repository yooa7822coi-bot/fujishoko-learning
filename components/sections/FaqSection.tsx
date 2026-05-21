'use client'

import { useState } from 'react'
import { faqs } from '@/data/faqs'
import { services } from '@/data/services'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { CtaButton } from '@/components/ui/CtaButton'
import { getCtaLabelByContext } from '@/lib/affiliateLinks'
import type { Faq } from '@/types/faq'

function FaqItem({ faq }: { faq: Faq }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <div className="flex items-start gap-3 pr-4">
          <span className="shrink-0 text-emerald-600 font-bold text-sm mt-0.5">Q</span>
          <span className="font-medium text-gray-900 text-sm leading-relaxed">{faq.question}</span>
        </div>
        <span
          className={`shrink-0 text-gray-400 text-sm transition-transform ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      {isOpen && (
        <div className="bg-emerald-50 border-t border-gray-200 px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="shrink-0 text-emerald-600 font-bold text-sm mt-0.5">A</span>
            <p className="text-sm text-gray-700 leading-relaxed">{faq.answer}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export function FaqSection() {
  return (
    <section id="faq" className="bg-gray-50 py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="よくある質問"
          title="保護者からよく聞かれる質問と回答"
          subtitle="サービス選びや出席扱い制度について、よくある疑問をまとめました。"
        />

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <FaqItem key={faq.id} faq={faq} />
          ))}
        </div>

        {/* ★ FAQ後CTA（8）：サービス別ボタン */}
        <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-5">
          <p className="text-sm font-bold text-gray-800 text-center mb-1">
            疑問が解消できたら、次のステップへ
          </p>
          <p className="text-xs text-gray-500 text-center mb-5">
            各サービスの詳細・料金は公式サイトで最新情報をご確認ください。
          </p>

          <div className="flex flex-col gap-4">
            {services.map((service) => (
              <div key={service.id} className={`rounded-xl p-4 border ${service.bgColor} ${service.borderColor}`}>
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className={`w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center font-bold text-xs ${service.themeColor}`}
                  >
                    {service.logoText.slice(0, 2)}
                  </div>
                  <div>
                    <span className={`text-sm font-bold ${service.themeColor}`}>{service.shortName}</span>
                    <span className="text-xs text-gray-500 ml-2">{service.rankLabel}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <CtaButton
                    serviceId={service.id}
                    serviceName={service.shortName}
                    type="trial"
                    ctaColor={service.ctaColor}
                    ctaHoverColor={service.ctaHoverColor}
                    label={getCtaLabelByContext('trial', service.shortName, 'after-faq')}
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

          <p className="text-xs text-gray-400 text-center mt-4">
            ※ 本リンクはアフィリエイト広告を含みます
          </p>
        </div>
      </div>
    </section>
  )
}
