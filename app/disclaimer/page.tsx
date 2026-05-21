/**
 * /disclaimer — 免責事項
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { siteConfig } from '@/data/site'

export const metadata: Metadata = {
  title: '免責事項｜不登校の子向けオンライン学習比較',
  description:
    '当サイトの情報の正確性・利用における免責事項について説明しています。',
  alternates: {
    canonical: `${siteConfig.url}/disclaimer`,
  },
}

export default function DisclaimerPage() {
  const lastUpdated = '2025年5月'

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 py-10">
          {/* パンくず */}
          <nav aria-label="パンくずリスト" className="text-sm text-gray-500 mb-6">
            <ol className="flex gap-1 items-center">
              <li>
                <Link href="/" className="hover:text-indigo-600">トップ</Link>
              </li>
              <li aria-hidden="true">›</li>
              <li className="text-gray-700">免責事項</li>
            </ol>
          </nav>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">免責事項</h1>
          <p className="text-sm text-gray-500 mb-8">最終更新：{lastUpdated}</p>

          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 space-y-8 text-sm text-gray-700 leading-relaxed">

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">情報の正確性について</h2>
              <p className="mb-3">
                当サイト（{siteConfig.name}）に掲載する情報は、
                公式サイトや公的資料をもとに編集部が調査・作成しています。
                できる限り正確な情報の提供に努めていますが、
                掲載内容の完全性・正確性・最新性を保証するものではありません。
              </p>
              <p>
                料金・サービス内容・制度等は予告なく変更される場合があります。
                最新情報は必ず各サービスの公式サイトおよび関係機関にてご確認ください。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">利用における免責</h2>
              <p className="mb-3">
                当サイトの情報をご利用になった結果として生じた損害・トラブルについて、
                当サイトは一切の責任を負いません。
              </p>
              <p>
                掲載サービスの利用・申し込みについては、必ずご自身でサービスの詳細・
                利用規約・料金を確認のうえ、自己責任においてご判断ください。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">アフィリエイト広告について</h2>
              <p className="mb-3">
                当サイトはアフィリエイト広告を掲載しており、
                読者がリンクを経由してサービスに申し込んだ場合、
                当サイトが紹介料（アフィリエイト報酬）を受け取ることがあります。
              </p>
              <p className="mb-3">
                報酬の有無・金額は、掲載サービスの選定・ランキング・評価・コンテンツ内容に
                影響を与えません。
              </p>
              <p>
                アフィリエイトリンクには
                <code className="bg-gray-100 px-1 rounded mx-1">rel=&quot;sponsored&quot;</code>
                属性を付与しています。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">口コミ・評価点について</h2>
              <p className="mb-3">
                当サイトに掲載する口コミ・評価点のうち、「サンプルデータ」と明記しているものは
                実際の利用者の声ではなく、説明用のサンプルです。
              </p>
              <p>
                実際の利用者の評価は個人によって異なります。
                サービスの効果・成果について、当サイトは保証しません。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">YMYL領域に関する注意</h2>
              <p className="mb-3">
                当サイトは、不登校・教育・子どもの発達に関する情報を扱うYMYL（Your Money or Your Life）
                領域のサイトです。
              </p>
              <p>
                医療的診断・療育・専門的なカウンセリングが必要な場合は、
                必ず資格を持つ専門家（医師・臨床心理士・特別支援教育の専門家など）にご相談ください。
                当サイトの情報は専門家の助言に代わるものではありません。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">著作権について</h2>
              <p>
                当サイトに掲載するテキスト・画像・デザインの著作権は当サイト運営者に帰属します。
                無断での転載・複製・改変は禁止します。
                引用する場合は、出典を明記したうえで必要最小限の範囲に留めてください。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">外部リンクについて</h2>
              <p>
                当サイトから外部サイトへのリンクが含まれる場合があります。
                リンク先のコンテンツ・正確性・サービス内容について、
                当サイトは一切の責任を負いません。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">お問い合わせ</h2>
              <p>
                免責事項に関するご質問・内容の誤りのご指摘は、
                <Link href="/contact" className="text-indigo-600 hover:underline mx-1">
                  お問い合わせページ
                </Link>
                からご連絡ください。
              </p>
            </section>
          </div>

          <div className="mt-8 flex gap-4 text-sm">
            <Link href="/privacy" className="text-indigo-600 hover:underline">
              プライバシーポリシー
            </Link>
            <Link href="/about" className="text-indigo-600 hover:underline">
              運営者情報
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
