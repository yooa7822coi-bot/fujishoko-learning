import { SectionHeader } from '@/components/ui/SectionHeader'

const steps = [
  {
    num: '01',
    title: '最優先の悩みを1つ決める',
    body: '「出席扱いがほしい」「学習の遅れを取り戻したい」「高校受験したい」「居場所がほしい」のうち、今一番解決したいことを決めてください。複数あっても、まず1つに絞ることで選びやすくなります。',
    caution: null,
  },
  {
    num: '02',
    title: '予算の上限を決める',
    body: '月額の目安は「すらら：8,228円〜」「クラスジャパン：11,000円〜」「家庭教師の銀河：要見積もり」です。継続することが大切なので、無理のない金額設定が重要です。',
    caution: '料金は変動する場合があります。必ず公式サイトで最新情報をご確認ください。',
  },
  {
    num: '03',
    title: '必ず無料体験から始める',
    body: '3つのサービスすべてに無料体験があります。いきなり入会せず、まず無料で試してからお子さんに合うか確認しましょう。相性は実際に使ってみないとわかりません。',
    caution: null,
  },
  {
    num: '04',
    title: 'デメリットを確認する',
    body: 'どのサービスにも向いていないケースがあります。「出席扱い希望なのに銀河を選んだ」「受験対策したいのにクラスジャパンを選んだ」といったミスマッチを避けるため、デメリット欄を必ず確認してください。',
    caution: null,
  },
  {
    num: '05',
    title: '在籍校に事前相談する（出席扱い希望の場合）',
    body: '出席扱い制度は学校・教育委員会の判断が必要です。サービスに申し込む前に、在籍校の担任・校長に相談することを強くおすすめします。サービス側も申請サポートを提供しています。',
    caution: '出席扱いの可否はサービス利用だけでは決まりません。必ず学校と事前調整してください。',
  },
]

const mistakes = [
  '出席扱い対応のないサービスを選んで後悔（→ 対応サービス：すらら・クラスジャパン）',
  '料金が「要見積もり」のサービスで予算オーバーになった（→ 先に無料相談で確認を）',
  'お子さんに確認せずに申し込んだが、本人が嫌がって使わなかった（→ 無料体験で一緒に確認）',
  '複数のサービスを同時に申し込んで費用がかさんだ（→ 1つずつ試してから追加検討）',
]

export function SelectionGuide() {
  return (
    <section id="selection-guide" className="bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="失敗しない選び方"
          title="後悔しないサービスの選び方 5ステップ"
          subtitle="多くの保護者が陥りやすい選び方の失敗と、正しい手順を解説します。"
        />

        {/* ステップ */}
        <div className="flex flex-col gap-4 mb-8">
          {steps.map((step) => (
            <div key={step.num} className="bg-white rounded-xl border border-gray-200 p-5 flex gap-4">
              <div className="shrink-0">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-600 text-white font-bold text-sm">
                  {step.num}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-sm mb-1">{step.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{step.body}</p>
                {step.caution && (
                  <p className="mt-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-3 py-1.5 leading-relaxed">
                    ⚠️ {step.caution}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* よくある失敗 */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
          <h3 className="font-bold text-red-700 text-sm mb-3">❌ よくある選び方の失敗</h3>
          <ul className="flex flex-col gap-2">
            {mistakes.map((m, i) => (
              <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                <span className="text-red-400 shrink-0 mt-0.5">×</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
