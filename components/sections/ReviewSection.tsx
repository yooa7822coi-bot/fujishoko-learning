import { services } from '@/data/services'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function ReviewSection() {
  return (
    <section id="reviews" className="bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="口コミ・評判"
          title="各サービスの口コミ・評判について"
          subtitle="利用者の声を参考に、サービス選びの判断材料にしてください。"
        />

        {/* 口コミの取り扱いについての開示 */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-800 leading-relaxed">
          <p className="font-semibold mb-1">📢 口コミ掲載方針について</p>
          <p>
            本サイトでは口コミ・評判の捏造・作成は一切行っていません。
            詳細なレビューは各サービスの個別記事でご確認ください。
            SNSや口コミサイトで実際の利用者の声を確認することもおすすめします。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`${service.bgColor} rounded-xl border ${service.borderColor} p-4`}
            >
              <h3 className={`font-bold text-sm mb-2 ${service.themeColor}`}>{service.shortName}</h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                口コミ・体験談・デメリットを含む詳細レビューは個別記事で掲載予定です。
              </p>
              <a
                href={`/${service.id}-review`}
                className={`block text-center text-xs font-bold py-2 px-3 rounded-lg border ${service.borderColor} ${service.themeColor} hover:opacity-80 transition-opacity`}
              >
                {service.shortName}の詳細レビューを見る →
              </a>
            </div>
          ))}
        </div>

        {/* 保護者が口コミを調べるためのヒント */}
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          <h3 className="font-bold text-gray-900 text-sm mb-3">
            💡 口コミを自分で調べる際のポイント
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 shrink-0 mt-0.5">▶</span>
              <span>
                <strong>X（旧Twitter）</strong>でサービス名を検索すると、リアルな保護者の声が見つかることがあります。
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 shrink-0 mt-0.5">▶</span>
              <span>
                <strong>無料体験</strong>で実際にお子さんに試してもらうのが最も確実です。
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 shrink-0 mt-0.5">▶</span>
              <span>
                良い口コミだけでなく、<strong>悪い口コミ・向いていなかった声</strong>も参考にすることで、より正確な判断ができます。
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
