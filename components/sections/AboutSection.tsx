import { SectionHeader } from '@/components/ui/SectionHeader'

const points = [
  {
    icon: '📊',
    title: '3サービスを徹底比較',
    desc: 'すらら・クラスジャパン小中学園・家庭教師の銀河を出席扱い・料金・発達特性対応・高校受験サポートの観点で比較します。',
  },
  {
    icon: '🎯',
    title: '悩みに合ったサービスがわかる',
    desc: '「出席扱いがほしい」「学習の遅れを取り戻したい」「高校受験したい」など、状況別におすすめのサービスを提示します。',
  },
  {
    icon: '✅',
    title: 'メリット・デメリットを正直に掲載',
    desc: '良い点だけでなく、デメリット・向いていないケースも正直に記載しています。無理のない選択をサポートします。',
  },
  {
    icon: '🆓',
    title: '無料体験から始められる情報を掲載',
    desc: '3サービスすべて無料体験に対応しています。費用をかける前に実際に試してから判断できます。',
  },
  {
    icon: '🔄',
    title: '最新情報を随時確認・更新',
    desc: '料金・キャンペーン・ASP掲載情報は変動するため、確認日を明記し、できる限り最新情報を掲載しています。',
  },
  {
    icon: '⚖️',
    title: '薬機法・景品表示法に配慮した誠実な表現',
    desc: '誇大表現・断定表現を避け、根拠のある情報のみを掲載しています。YMYL領域の情報として責任を持って発信します。',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-emerald-50 py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="このサイトについて"
          title="このサイトでわかること"
          subtitle="不登校・登校しぶりの小学生・中学生の子どもを持つ保護者の方に向けて、オンライン学習サービスを正直に比較・紹介します。"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {points.map((p) => (
            <div key={p.title} className="bg-white rounded-xl p-5 shadow-sm border border-emerald-100">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl" aria-hidden="true">
                  {p.icon}
                </span>
                <h3 className="font-bold text-gray-900 text-sm">{p.title}</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
