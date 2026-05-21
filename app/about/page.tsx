/**
 * /about — 運営者情報・編集方針
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { siteConfig } from '@/data/site'

export const metadata: Metadata = {
  title: '運営者情報・編集方針｜不登校の子向けオンライン学習比較',
  description:
    '当サイトの運営者情報、編集方針、評価基準、アフィリエイト開示について説明します。',
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  robots: { index: true, follow: true },
}

export default function AboutPage() {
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
              <li className="text-gray-700">運営者情報</li>
            </ol>
          </nav>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            運営者情報・編集方針
          </h1>

          {/* アフィリエイト開示 */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-sm text-amber-800">
            <p className="font-bold mb-1">📢 広告・アフィリエイト開示</p>
            <p>
              本サイトはアフィリエイト広告を含みます。サービス事業者から広告費を受け取る場合がありますが、
              掲載するサービスの選定・評価・コンテンツ制作は編集部が独自に行っており、
              広告主の意向によって内容を変更することはありません。
            </p>
          </div>

          <div className="space-y-10">
            {/* 運営者情報 */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-indigo-400">
                運営者情報
              </h2>
              <table className="w-full text-sm border-collapse">
                <tbody>
                  {[
                    { label: 'サイト名', value: siteConfig.name },
                    { label: 'URL', value: siteConfig.url },
                    { label: '運営主体', value: '個人運営（非法人）' },
                    { label: '運営開始', value: '2025年' },
                    {
                      label: 'お問い合わせ',
                      value: 'contact ページをご確認ください',
                    },
                  ].map((row) => (
                    <tr key={row.label} className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-left text-gray-600 font-medium w-32 align-top">
                        {row.label}
                      </th>
                      <td className="py-3 text-gray-800">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {/* サイトの目的 */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-indigo-400">
                サイトの目的
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                本サイトは、不登校・登校しぶりのお子さんをお持ちの保護者が、
                適切なオンライン学習サービスを選べるよう支援することを目的としています。
              </p>
              <p className="text-gray-700 leading-relaxed">
                「どのサービスが子どもに合っているのか分からない」「出席扱いになるのか不安」
                「学習の遅れをどう取り戻せばいいか」といった疑問に、
                できる限り中立的・根拠のある情報でお答えします。
              </p>
            </section>

            {/* 編集方針 */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-indigo-400">
                編集方針
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: '情報の正確性を重視します',
                    desc: '料金・機能・制度情報は公式サイトや公的資料を参照し、確認日を明記します。情報が古くなった場合は速やかに更新します。',
                  },
                  {
                    title: '誇大表現・断定表現を避けます',
                    desc: '「必ず」「絶対」「最高」などの根拠のない断定表現は使用しません。メリット・デメリットを公平に記載します。',
                  },
                  {
                    title: '口コミ・評価点を捏造しません',
                    desc: '口コミ・体験談はサンプルデータである旨を明記するか、信頼できる情報源からの引用に限ります。根拠のない評価点は掲載しません。',
                  },
                  {
                    title: '広告主から独立した評価を行います',
                    desc: '掲載サービスの選定・評価・記事内容は編集部が独自に決定します。広告費の受け取りは評価内容に影響しません。',
                  },
                  {
                    title: 'YMYL・薬機法・景品表示法に配慮します',
                    desc: '健康・医療・教育に関わるYMYL領域のコンテンツとして、根拠のない効果・効能の表現は行いません。',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-white border border-gray-200 rounded-lg p-4">
                    <p className="font-bold text-gray-800 text-sm mb-1">✓ {item.title}</p>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 評価基準 */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-indigo-400">
                サービス評価基準
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                当サイトでは、以下の基準でオンライン学習サービスを評価しています。
                評価はあくまで編集部の調査・分析に基づくものであり、個人差があることをご理解ください。
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: '料金・コスパ', desc: '月額・入会金・プランの費用対効果' },
                  { label: '実績・信頼性', desc: '運営年数・利用者数・公的認知度' },
                  { label: '口コミ・評判', desc: '保護者からの評価・継続率' },
                  { label: 'サポート体制', desc: '問い合わせ対応・学習相談の充実度' },
                  { label: '使いやすさ', desc: 'UI/UX・端末対応・学習開始のしやすさ' },
                  { label: '初心者対応', desc: '初めて使う保護者・子どもへの配慮' },
                  { label: '独自性', desc: '他サービスにはない特徴・機能' },
                  { label: 'ADHD・LD対応', desc: '発達特性への理解・専門スタッフ' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-3"
                  >
                    <p className="font-bold text-gray-800 text-xs mb-0.5">{item.label}</p>
                    <p className="text-gray-500 text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 利益相反開示 */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-indigo-400">
                利益相反の開示
              </h2>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-sm text-gray-700 space-y-3">
                <p>
                  当サイトは、掲載しているサービス事業者のアフィリエイトプログラムに参加しており、
                  読者がリンクを経由してサービスを申し込んだ場合、報酬を受け取ることがあります。
                </p>
                <p>
                  ただし、報酬の有無・金額は、掲載するサービスの選定・ランキング・記事内容の評価に影響を与えません。
                  不登校の子どもを持つ保護者にとって、実際に役立つ情報を提供することを最優先しています。
                </p>
                <p>
                  広告リンクには
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    rel=&quot;nofollow noopener sponsored&quot;
                  </code>
                  を付与し、広告であることを明示しています。
                </p>
              </div>
            </section>

            {/* お問い合わせ */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-indigo-400">
                お問い合わせ
              </h2>
              <p className="text-gray-700 text-sm mb-4">
                記事内容の誤り・情報の更新依頼・取材・広告掲載に関するお問い合わせは、
                お問い合わせページからご連絡ください。
              </p>
              <Link
                href="/contact"
                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-lg text-sm transition-colors"
              >
                お問い合わせページへ
              </Link>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
