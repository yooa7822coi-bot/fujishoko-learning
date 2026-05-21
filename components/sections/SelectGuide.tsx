import { SectionHeader } from '@/components/ui/SectionHeader'

const guides = [
  {
    condition: '出席扱いを最優先にしたい',
    icon: '📋',
    primary: 'クラスジャパン小中学園',
    primaryReason: '出席扱い申請サポートが充実し、居場所としての機能も持つ',
    secondary: 'すらら',
    secondaryReason: '出席扱い対応あり。学習の遅れも同時にカバーできる',
    href: '#service-class-japan',
  },
  {
    condition: '学習の遅れを取り戻したい',
    icon: '📚',
    primary: 'すらら',
    primaryReason: 'AI無学年式でさかのぼり学習が可能。苦手単元を自動特定',
    secondary: '家庭教師の銀河',
    secondaryReason: '個別指導で一人ひとりに合った学習計画を設計',
    href: '#service-surara',
  },
  {
    condition: '高校受験を本格的に目指したい',
    icon: '🎓',
    primary: '家庭教師の銀河',
    primaryReason: '不登校専門の個別指導で高校受験まで一貫してサポート',
    secondary: 'すらら',
    secondaryReason: '基礎固めに活用しながら受験準備の土台を作れる',
    href: '#service-ginga',
  },
  {
    condition: '発達特性（ADHD・LD等）がある',
    icon: '🧩',
    primary: 'すらら',
    primaryReason: '発達特性への学習支援実績が豊富。自分ペースで進められる',
    secondary: 'クラスジャパン小中学園',
    secondaryReason: '個別サポートあり。居場所としての安心感も得られる',
    href: '#service-surara',
  },
  {
    condition: '子どもに居場所・仲間を作ってあげたい',
    icon: '🏠',
    primary: 'クラスジャパン小中学園',
    primaryReason: '同じ境遇の子どもたちとオンラインで交流できる居場所がある',
    secondary: '—',
    secondaryReason: 'コミュニティ機能は他の2サービスにはない特徴',
    href: '#service-class-japan',
  },
]

export function SelectGuide() {
  return (
    <section id="select-guide" className="bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="サービスの選び方"
          title="悩み別おすすめサービスガイド"
          subtitle="お子さんの状況・優先したいことから最適なサービスを確認できます。"
        />

        <div className="flex flex-col gap-5">
          {guides.map((g) => (
            <div
              key={g.condition}
              className="border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-emerald-200 transition-colors"
            >
              {/* 悩みヘッダー */}
              <div className="bg-gray-50 px-5 py-3 flex items-center gap-2 border-b border-gray-200">
                <span className="text-xl" aria-hidden="true">
                  {g.icon}
                </span>
                <h3 className="font-bold text-gray-900 text-sm">{g.condition}</h3>
              </div>

              <div className="p-5">
                {/* 第1推薦 */}
                <div className="flex items-start gap-3 mb-3">
                  <span className="shrink-0 inline-flex items-center justify-center w-6 h-6 bg-emerald-600 text-white rounded-full text-xs font-bold mt-0.5">
                    1
                  </span>
                  <div>
                    <p className="font-bold text-emerald-700 text-sm">{g.primary}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{g.primaryReason}</p>
                  </div>
                </div>

                {/* 第2推薦 */}
                {g.secondary !== '—' && (
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 inline-flex items-center justify-center w-6 h-6 bg-gray-300 text-gray-700 rounded-full text-xs font-bold mt-0.5">
                      2
                    </span>
                    <div>
                      <p className="font-bold text-gray-700 text-sm">{g.secondary}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{g.secondaryReason}</p>
                    </div>
                  </div>
                )}
                {g.secondary === '—' && (
                  <p className="text-xs text-gray-400 pl-9">{g.secondaryReason}</p>
                )}

                <a
                  href={g.href}
                  className="block mt-4 text-xs text-center text-emerald-600 border border-emerald-300 rounded-lg py-2 hover:bg-emerald-50 transition-colors"
                >
                  このサービスの詳細を見る →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
