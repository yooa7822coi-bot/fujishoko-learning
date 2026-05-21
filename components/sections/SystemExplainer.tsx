import { SectionHeader } from '@/components/ui/SectionHeader'

export function SystemExplainer() {
  return (
    <section id="about-system" className="bg-emerald-700 text-white py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="出席扱い制度とは"
          title="オンライン学習が「出席」として認められる制度があります"
          subtitle="保護者から最も多く聞かれる「出席扱い」について、制度の概要をわかりやすく解説します。"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="font-bold text-emerald-200 text-xs mb-2">📌 制度の根拠</p>
            <p className="text-sm leading-relaxed">
              文部科学省が2019年に通知した「不登校児童生徒への支援の在り方について」が根拠です。ICTを活用した学習活動を出席として認める方針が示されています。
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="font-bold text-emerald-200 text-xs mb-2">📋 必要な手続き</p>
            <p className="text-sm leading-relaxed">
              出席扱いには在籍校の校長・担任への申請が必要です。サービス利用だけで自動的に認定されるわけではないため、学校との事前相談が重要です。
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="font-bold text-emerald-200 text-xs mb-2">✅ 対応サービス</p>
            <p className="text-sm leading-relaxed">
              本サイトで紹介するすらら・クラスジャパン小中学園は、この制度への対応実績があります。申請サポートの充実度はサービスにより異なります。
            </p>
          </div>
        </div>

        {/* 重要注意事項 */}
        <div className="bg-white/10 border border-white/20 rounded-xl p-4 text-sm leading-relaxed">
          <p className="font-bold text-yellow-300 mb-2">⚠️ 重要な注意点</p>
          <p>
            出席扱いの可否は<strong>各学校・教育委員会が個別に判断</strong>します。制度に対応したサービスを利用していても、必ずしも認定されるとは限りません。
            必ず在籍校の担任・管理職に事前相談のうえ、手続きを進めてください。
          </p>
        </div>

        <div className="mt-6 text-center">
          <a
            href="https://www.mext.go.jp/content/20230424-mxt_jidou02-000003231_002.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-emerald-700 font-bold text-sm px-5 py-3 rounded-xl hover:bg-emerald-50 transition-colors"
          >
            📄 文部科学省の通知原文を確認する ↗
          </a>
        </div>
      </div>
    </section>
  )
}
