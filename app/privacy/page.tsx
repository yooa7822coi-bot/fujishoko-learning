/**
 * /privacy — プライバシーポリシー
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { siteConfig } from '@/data/site'

export const metadata: Metadata = {
  title: 'プライバシーポリシー｜不登校の子向けオンライン学習比較',
  description:
    '個人情報の取り扱い、Cookie・アクセス解析、アフィリエイト広告に関するプライバシーポリシーです。',
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
}

export default function PrivacyPage() {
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
              <li className="text-gray-700">プライバシーポリシー</li>
            </ol>
          </nav>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            プライバシーポリシー
          </h1>
          <p className="text-sm text-gray-500 mb-8">最終更新：{lastUpdated}</p>

          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 space-y-8 text-sm text-gray-700 leading-relaxed">

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">基本方針</h2>
              <p>
                {siteConfig.name}（以下「当サイト」）は、ユーザーのプライバシーを尊重し、
                個人情報の適切な管理・保護に努めます。
                本プライバシーポリシーは、当サイトにおける個人情報の取り扱いについて説明します。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">収集する情報</h2>
              <p className="mb-3">当サイトでは、以下の情報を収集することがあります。</p>
              <ul className="space-y-2 pl-4">
                {[
                  'お問い合わせフォームを通じて送信された氏名・メールアドレス・お問い合わせ内容',
                  'アクセス解析ツールによって収集されるIPアドレス・ブラウザ情報・閲覧ページ・滞在時間などの行動データ',
                  'アフィリエイトプログラムを通じたクリック・申込みに関するデータ（アフィリエイト事業者が収集）',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-indigo-500 flex-shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">個人情報の利用目的</h2>
              <p className="mb-3">収集した個人情報は、以下の目的のみに使用します。</p>
              <ul className="space-y-2 pl-4">
                {[
                  'お問い合わせへの回答・対応',
                  'サイトの改善・コンテンツの最適化',
                  'アクセス状況の分析',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-indigo-500 flex-shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3">
                法令に基づく場合を除き、収集した個人情報を第三者へ提供・販売することはありません。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Cookie・アクセス解析について</h2>
              <p className="mb-3">
                当サイトでは、Google アナリティクス（Google Analytics）を利用して
                アクセス状況を分析しています。Google アナリティクスは Cookie を使用して
                情報を収集しますが、個人を特定できる情報は含まれません。
              </p>
              <p className="mb-3">
                Google アナリティクスによるデータ収集・処理の仕組みについては、
                Google 社のプライバシーポリシーをご確認ください。
                また、Google アナリティクスのオプトアウトにより、
                データ収集を無効化することができます。
              </p>
              <p>
                ブラウザの設定により Cookie を無効にすることもできますが、
                一部のサービスが正常に機能しなくなる場合があります。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">アフィリエイト広告について</h2>
              <p className="mb-3">
                当サイトはアフィリエイト広告を掲載しており、読者がリンクを経由して
                サービスに申し込んだ場合、当サイトが報酬を受け取ることがあります。
              </p>
              <p>
                アフィリエイトリンクには
                <code className="bg-gray-100 px-1 rounded mx-1">
                  rel=&quot;sponsored&quot;
                </code>
                属性を付与し、広告であることを明示しています。
                詳細は
                <Link href="/about" className="text-indigo-600 hover:underline mx-1">
                  運営者情報
                </Link>
                をご覧ください。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">外部リンクについて</h2>
              <p>
                当サイトから外部サイトへのリンクが含まれる場合があります。
                外部サイトのプライバシー慣行・コンテンツについては、当サイトは責任を負いません。
                外部サイトをご利用の際は、各サイトのプライバシーポリシーをご確認ください。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">
                個人情報の開示・訂正・削除
              </h2>
              <p>
                ご自身の個人情報の開示・訂正・削除をご希望の場合は、
                <Link href="/contact" className="text-indigo-600 hover:underline mx-1">
                  お問い合わせページ
                </Link>
                からご連絡ください。本人確認のうえ、合理的な期間内に対応いたします。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">
                プライバシーポリシーの変更
              </h2>
              <p>
                本プライバシーポリシーは、法令の改正やサービス内容の変更に応じて、
                予告なく変更することがあります。変更後のポリシーは当ページにて掲載します。
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">お問い合わせ</h2>
              <p>
                プライバシーポリシーに関するご質問は、
                <Link href="/contact" className="text-indigo-600 hover:underline mx-1">
                  お問い合わせページ
                </Link>
                からご連絡ください。
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
