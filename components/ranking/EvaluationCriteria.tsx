import { SectionHeader } from '@/components/ui/SectionHeader'

const criteria = [
  {
    key: '料金',
    icon: '💰',
    desc: '月額・入会金・年間コストの負担感。不登校家庭の継続しやすさを重視。',
  },
  {
    key: '実績',
    icon: '📊',
    desc: '不登校・発達特性のある子どもへの支援実績・サービス提供年数。',
  },
  {
    key: '口コミ評価',
    icon: '💬',
    desc: '保護者・子どもからの評判。SNSや公式事例から把握できる満足度。',
  },
  {
    key: 'サポート',
    icon: '🤝',
    desc: '学習サポート・出席扱い申請補助・保護者への問い合わせ対応の充実度。',
  },
  {
    key: '使いやすさ',
    icon: '📱',
    desc: 'UI・操作性・子どもが直感的に使えるかどうか。学習継続のしやすさ。',
  },
  {
    key: '初心者向け度',
    icon: '🌱',
    desc: '学習が遅れている子・学習習慣がない子でも始めやすいか。',
  },
  {
    key: 'コスパ',
    icon: '⚖️',
    desc: '費用対効果。料金に見合った学習成果・サポートが期待できるか。',
  },
  {
    key: '独自性',
    icon: '✨',
    desc: '他サービスにはない特徴・不登校対応における差別化ポイント。',
  },
  {
    key: 'キャンペーン',
    icon: '🎁',
    desc: '無料体験・入会特典・期間限定キャンペーンの充実度。',
  },
  {
    key: '総合おすすめ度',
    icon: '🏆',
    desc: '上記9項目を総合的に考慮した、編集部による最終評価スコア。',
  },
]

export function EvaluationCriteria() {
  return (
    <section className="bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="評価基準"
          title="ランキングの評価基準・採点方法"
          subtitle="編集部が独自に設定した10項目で各サービスを評価しています。スコアは1.0〜5.0（0.5刻み）で、主観的な評価を含みます。"
        />

        {/* 免責 */}
        <div className="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-700 leading-relaxed">
          <strong>📢 評価について：</strong>
          本ランキングは編集部の調査・判断に基づく評価であり、第三者機関による認定ではありません。
          各サービスに広告掲載・アフィリエイト報酬が発生する場合がありますが、評価の公平性を保つよう努めています。
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {criteria.map((c) => (
            <div key={c.key} className="bg-white rounded-xl p-4 border border-gray-200 flex items-start gap-3">
              <span className="text-xl shrink-0" aria-hidden="true">{c.icon}</span>
              <div>
                <p className="font-bold text-gray-900 text-sm">{c.key}</p>
                <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
