import { SectionHeader } from '@/components/ui/SectionHeader'

const targets = [
  {
    icon: '📋',
    title: '出席扱いを最優先にしたい家庭',
    first: { name: 'クラスジャパン小中学園', href: '#rank-2', reason: '出席扱い申請サポートが充実。居場所としての機能も持つ' },
    second: { name: 'すらら', href: '#rank-1', reason: '出席扱い対応実績あり。学習の遅れ対策も同時にできる' },
  },
  {
    icon: '📚',
    title: '学習の遅れを取り戻したい家庭',
    first: { name: 'すらら', href: '#rank-1', reason: 'AI無学年式でさかのぼり学習。苦手単元を自動特定' },
    second: { name: '家庭教師の銀河', href: '#rank-3', reason: '個別指導で一人ひとりに合った学習計画を設計' },
  },
  {
    icon: '🎓',
    title: '高校受験を本格的に目指したい家庭',
    first: { name: '家庭教師の銀河', href: '#rank-3', reason: '不登校専門の個別指導で受験まで一貫サポート' },
    second: { name: 'すらら', href: '#rank-1', reason: '基礎固め・学習習慣づくりに活用できる' },
  },
  {
    icon: '🧩',
    title: '発達特性（ADHD・LD等）がある家庭',
    first: { name: 'すらら', href: '#rank-1', reason: '発達特性への学習支援実績が豊富。自分ペースで進められる' },
    second: { name: 'クラスジャパン小中学園', href: '#rank-2', reason: '居場所で安心感を確保。個別サポートあり' },
  },
  {
    icon: '🏠',
    title: '子どもに居場所・仲間を作ってあげたい家庭',
    first: { name: 'クラスジャパン小中学園', href: '#rank-2', reason: '同じ境遇の子とオンラインで交流できる唯一のサービス' },
    second: null,
  },
  {
    icon: '💰',
    title: 'まず費用を抑えて試したい家庭',
    first: { name: 'すらら', href: '#rank-1', reason: '月額8,228円〜・無料体験で試してから検討できる' },
    second: { name: 'クラスジャパン小中学園', href: '#rank-2', reason: '無料トライアルで居場所の雰囲気を確認できる' },
  },
]

export function TargetGuide() {
  return (
    <section id="target-guide" className="bg-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="ターゲット別おすすめ"
          title="お子さんの状況・目的別 最適サービス"
          subtitle="どのサービスが合うか迷ったら、お子さんの状況に近いケースから選んでみてください。"
        />

        <div className="flex flex-col gap-4">
          {targets.map((t) => (
            <div key={t.title} className="border border-gray-200 rounded-xl overflow-hidden">
              {/* ヘッダー */}
              <div className="bg-emerald-50 px-5 py-3 flex items-center gap-2 border-b border-gray-200">
                <span className="text-xl" aria-hidden="true">{t.icon}</span>
                <h3 className="font-bold text-gray-900 text-sm">{t.title}</h3>
              </div>

              <div className="p-4 flex flex-col gap-2">
                {/* 第1推薦 */}
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">1</span>
                  <div>
                    <a href={t.first.href} className="font-bold text-emerald-700 text-sm hover:underline">
                      {t.first.name}
                    </a>
                    <p className="text-xs text-gray-600 mt-0.5">{t.first.reason}</p>
                  </div>
                </div>

                {/* 第2推薦 */}
                {t.second && (
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-gray-300 text-gray-700 text-xs font-bold flex items-center justify-center mt-0.5">2</span>
                    <div>
                      <a href={t.second.href} className="font-bold text-gray-700 text-sm hover:underline">
                        {t.second.name}
                      </a>
                      <p className="text-xs text-gray-500 mt-0.5">{t.second.reason}</p>
                    </div>
                  </div>
                )}
                {!t.second && (
                  <p className="text-xs text-gray-400 pl-9">このニーズに特化したサービスは現在このサービスのみです。</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
