import { SectionHeader } from '@/components/ui/SectionHeader'

const troubles = [
  {
    emoji: '😔',
    title: '学校を休んでいる間に勉強がどんどん遅れていく…',
    detail: '「このまま差がついてしまったら」という焦りを感じていませんか？',
    anchor: '#service-surara',
    anchorLabel: '→ 学習の遅れに強いサービスを見る',
  },
  {
    emoji: '📋',
    title: 'オンラインで学んでも「出席」として認められるの？',
    detail: '出席扱い制度への対応可否が気になっている方は多くいます。',
    anchor: '#about-system',
    anchorLabel: '→ 出席扱い制度について知る',
  },
  {
    emoji: '🎓',
    title: '不登校のまま高校受験・進学はできるの？',
    detail: '内申点・学力・志望校への影響が心配な方に向けた情報をまとめています。',
    anchor: '#service-ginga',
    anchorLabel: '→ 受験対策に強いサービスを見る',
  },
  {
    emoji: '🧩',
    title: 'うちの子は発達特性がある。続けられる学習方法がわからない',
    detail: 'ADHD・LD・ASDなど、お子さんの特性に合った学習環境を選ぶことが大切です。',
    anchor: '#service-surara',
    anchorLabel: '→ 発達特性対応サービスを見る',
  },
  {
    emoji: '💰',
    title: '塾に通えない分、費用も抑えたい。でも効果も出してほしい',
    detail: '料金・無料体験の情報を透明に掲載しています。まず試してから検討できます。',
    anchor: '#comparison',
    anchorLabel: '→ 料金を比較する',
  },
  {
    emoji: '🏠',
    title: '家にこもっていて、子どもが孤独にならないか心配',
    detail: '学習以外の居場所・同じ境遇の子どもとの交流ができるサービスもあります。',
    anchor: '#service-class-japan',
    anchorLabel: '→ 居場所型サービスを見る',
  },
]

export function TroubleSection() {
  return (
    <section id="troubles" className="bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="こんな悩みはありませんか？"
          title="不登校の子を持つ保護者が抱える6つの不安"
          subtitle="このサイトは、こうした悩みを持つ保護者の方に向けて、信頼できるオンライン学習サービスを比較・紹介しています。"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {troubles.map((t) => (
            <div
              key={t.title}
              className="bg-gray-50 rounded-xl p-5 border border-gray-200 hover:border-emerald-200 hover:bg-emerald-50 transition-all"
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl shrink-0" aria-hidden="true">
                  {t.emoji}
                </span>
                <p className="font-bold text-gray-900 text-sm leading-snug">{t.title}</p>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">{t.detail}</p>
              <a
                href={t.anchor}
                className="text-xs text-emerald-600 font-medium hover:text-emerald-700 hover:underline"
              >
                {t.anchorLabel}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
