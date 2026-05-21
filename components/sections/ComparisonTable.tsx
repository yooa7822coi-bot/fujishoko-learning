import { services } from '@/data/services'
import { siteConfig } from '@/data/site'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { CtaButton } from '@/components/ui/CtaButton'
import { getCtaLabelByContext } from '@/lib/affiliateLinks'
import type { SupportLevel } from '@/types/service'

const comparisonRows = [
  { label: '出席扱い対応', key: 'attendance' as const },
  { label: '自分ペース学習', key: 'selfPace' as const },
  { label: '高校受験サポート', key: 'examSupport' as const },
  { label: '発達特性への対応', key: 'development' as const },
  { label: '居場所・コミュニティ', key: 'community' as const },
]

const supportBgColors: Record<SupportLevel, string> = {
  yes: 'bg-emerald-50 text-emerald-700',
  partial: 'bg-amber-50 text-amber-700',
  no: 'bg-red-50 text-red-600',
}

/** 状況別おすすめ（比較表直下） */
const situationGuide = [
  {
    situation: '出席扱いを重視したい',
    icon: '📋',
    serviceId: 'class-japan' as const,
    reason: '文科省通知に基づく出席扱いに正式対応',
  },
  {
    situation: '学習の遅れを取り戻したい',
    icon: '📚',
    serviceId: 'surara' as const,
    reason: 'つまずき診断で弱点を特定し、基礎から学習',
  },
  {
    situation: '高校受験・個別指導を希望',
    icon: '🎓',
    serviceId: 'ginga' as const,
    reason: '不登校専門の家庭教師が個別サポート',
  },
]

export function ComparisonTable() {
  return (
    <section id="comparison" className="bg-gray-50 py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="サービス比較表"
          title="3サービスの特徴を一覧比較"
          subtitle="各サービスの対応状況を一目で確認できます。スマホでは横にスクロールできます。"
        />

        {/* 比較表（横スクロール対応） */}
        <div className="relative">
          {/* スクロール案内（スマホのみ） */}
          <p className="text-xs text-gray-400 mb-2 flex items-center gap-1 sm:hidden">
            <span>👈</span> 横にスクロールできます <span>👉</span>
          </p>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="min-w-[580px] w-full text-sm">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="sticky left-0 bg-gray-800 text-left px-4 py-3 font-semibold text-xs w-32 sm:w-40">
                    比較ポイント
                  </th>
                  {services.map((s) => (
                    <th key={s.id} className="px-4 py-3 font-semibold text-center text-xs">
                      <a href={`#service-${s.id}`} className="hover:underline">
                        {s.shortName}
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, ri) => (
                  <tr key={row.key} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="sticky left-0 px-4 py-3 font-medium text-gray-700 text-xs bg-inherit border-r border-gray-200">
                      {row.label}
                    </td>
                    {services.map((s) => {
                      const val = s.features[row.key]
                      return (
                        <td key={s.id} className="px-4 py-3 text-center">
                          <span
                            className={`inline-block px-2 py-1 rounded-lg text-xs font-medium ${supportBgColors[val.supported]}`}
                          >
                            {val.label}
                          </span>
                          {val.note && (
                            <p className="text-xs text-gray-400 mt-1 leading-tight">{val.note}</p>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}

                {/* 料金行 */}
                <tr className="bg-white border-t-2 border-gray-300">
                  <td className="sticky left-0 px-4 py-3 font-semibold text-gray-700 text-xs bg-white border-r border-gray-200">
                    月額料金（目安）
                  </td>
                  {services.map((s) => (
                    <td key={s.id} className="px-4 py-3 text-center">
                      <span className="font-bold text-gray-900 text-xs">{s.pricing.monthly}</span>
                    </td>
                  ))}
                </tr>

                {/* 対象学年行 */}
                <tr className="bg-gray-50">
                  <td className="sticky left-0 px-4 py-3 font-medium text-gray-700 text-xs bg-gray-50 border-r border-gray-200">
                    対象学年
                  </td>
                  {services.map((s) => (
                    <td key={s.id} className="px-4 py-3 text-center">
                      <span className="text-xs text-gray-700">{s.targetGrades}</span>
                    </td>
                  ))}
                </tr>

                {/* 学習形式行 */}
                <tr className="bg-white">
                  <td className="sticky left-0 px-4 py-3 font-medium text-gray-700 text-xs bg-white border-r border-gray-200">
                    学習形式
                  </td>
                  {services.map((s) => (
                    <td key={s.id} className="px-4 py-3 text-center">
                      <span className="text-xs text-gray-700">{s.format}</span>
                    </td>
                  ))}
                </tr>

                {/* 無料体験行 */}
                <tr className="bg-gray-50">
                  <td className="sticky left-0 px-4 py-3 font-medium text-gray-700 text-xs bg-gray-50 border-r border-gray-200">
                    無料体験
                  </td>
                  {services.map((s) => (
                    <td key={s.id} className="px-4 py-3 text-center">
                      <span className="text-xs font-bold text-emerald-600">
                        {s.pricing.trialLabel}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* ★ 比較表内CTA行（3）*/}
                <tr className="bg-gray-800 border-t-2 border-gray-600">
                  <td className="sticky left-0 px-4 py-3 font-semibold text-gray-200 text-xs bg-gray-800 border-r border-gray-600">
                    詳細・体験
                  </td>
                  {services.map((s) => (
                    <td key={s.id} className="px-3 py-3 text-center">
                      <a
                        href={`#service-${s.id}`}
                        className={`block text-white text-xs font-bold px-2 py-2 rounded-lg transition-all active:scale-95 ${s.ctaColor}`}
                      >
                        {getCtaLabelByContext('trial', s.shortName, 'comparison')}
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* 凡例 */}
          <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-emerald-200 rounded-sm"></span>✅ 対応
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-amber-200 rounded-sm"></span>△ 部分対応・要確認
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-red-200 rounded-sm"></span>❌ 非対応
            </span>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-3 mb-8 leading-relaxed">
          ※ 掲載情報は{siteConfig.lastConfirmedAt}確認時点のものです。最新情報は必ず各公式サイトでご確認ください。
        </p>

        {/* ★ 状況別おすすめ + 個別CTA（比較表直後・3）*/}
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h3 className="text-sm font-bold text-gray-800 mb-4 text-center">
            お子さんの状況から選ぶ
          </h3>
          <div className="flex flex-col gap-3">
            {situationGuide.map((guide) => {
              const service = services.find((s) => s.id === guide.serviceId)
              if (!service) return null
              return (
                <div
                  key={guide.serviceId}
                  className={`border rounded-xl p-4 flex items-start gap-3 ${service.bgColor} ${service.borderColor}`}
                >
                  <span className="text-2xl shrink-0" aria-hidden="true">{guide.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-700 mb-0.5">{guide.situation}</p>
                    <p className={`text-sm font-bold mb-0.5 ${service.themeColor}`}>
                      {service.shortName} がおすすめ
                    </p>
                    <p className="text-xs text-gray-600 mb-3">{guide.reason}</p>
                    <CtaButton
                      serviceId={service.id}
                      serviceName={service.shortName}
                      type="trial"
                      ctaColor={service.ctaColor}
                      ctaHoverColor={service.ctaHoverColor}
                      label={getCtaLabelByContext('trial', service.shortName, 'comparison')}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
