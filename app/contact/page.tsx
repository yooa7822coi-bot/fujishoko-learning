/**
 * /contact — お問い合わせ
 *
 * 外部フォームへの誘導 + よくある質問への内部リンク。
 * フォームのURLは環境変数または直接書き換えて使用してください。
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { siteConfig } from '@/data/site'

export const metadata: Metadata = {
  title: 'お問い合わせ｜不登校の子向けオンライン学習比較',
  description:
    '当サイトへのお問い合わせはこちらから。記事内容のご指摘・修正依頼・掲載に関するご相談を受け付けています。',
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
}

// ★ お問い合わせフォームのURL（Googleフォームなど）を設定してください
const CONTACT_FORM_URL = 'https://forms.gle/XXXXXXXXXX' // TODO: 実際のURLに差し替え

const FAQ_ITEMS = [
  {
    q: '掲載サービスへのお申し込みはどこからできますか？',
    a: '各サービスの詳細ページからアクセスできます。当サイトのリンクはアフィリエイトリンクを含みます。',
    link: '/ranking',
    linkLabel: 'ランキングページへ',
  },
  {
    q: '掲載情報の誤りを発見しました',
    a: 'お問い合わせフォームよりご連絡ください。確認のうえ速やかに修正いたします。',
    link: null,
    linkLabel: null,
  },
  {
    q: 'サービスを掲載してほしい / 広告掲載について',
    a: 'お問い合わせフォームより詳細をお送りください。内容を確認のうえ、ご返答いたします。',
    link: null,
    linkLabel: null,
  },
  {
    q: '記事の転載・引用について',
    a: '引用の場合は出典を明記し、必要最小限の範囲でお願いします。転載のご相談はお問い合わせください。',
    link: '/disclaimer',
    linkLabel: '免責事項を確認する',
  },
]

export default function ContactPage() {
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
              <li className="text-gray-700">お問い合わせ</li>
            </ol>
          </nav>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">お問い合わせ</h1>
          <p className="text-gray-600 text-sm mb-8">
            記事内容のご指摘・修正依頼・サービス掲載のご相談などをお受けしています。
          </p>

          {/* よくある質問（お問い合わせ前に確認） */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              お問い合わせ前によくある質問
            </h2>
            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.q}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <summary className="flex items-center justify-between px-4 py-3 cursor-pointer bg-white hover:bg-gray-50 text-sm font-bold text-gray-800">
                    <span className="flex gap-2 items-start">
                      <span className="text-indigo-600 flex-shrink-0">Q.</span>
                      {item.q}
                    </span>
                    <span className="text-gray-400 ml-2 flex-shrink-0">＋</span>
                  </summary>
                  <div className="px-4 py-3 bg-indigo-50 border-t border-gray-200 text-sm text-gray-700">
                    <span className="font-bold text-indigo-700">A. </span>
                    {item.a}
                    {item.link && (
                      <Link
                        href={item.link}
                        className="ml-2 text-indigo-600 hover:underline text-xs"
                      >
                        {item.linkLabel} →
                      </Link>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* お問い合わせフォームへの誘導 */}
          <section className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-3">お問い合わせフォーム</h2>
            <p className="text-sm text-gray-600 mb-6">
              下記よりGoogleフォームにアクセスしてお問い合わせください。
              通常2〜5営業日以内にご返答いたします。
            </p>

            <div className="space-y-3 text-sm text-gray-700 mb-6">
              <div className="flex gap-3 items-start">
                <span className="w-5 h-5 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  1
                </span>
                <p>下のボタンからGoogleフォームを開いてください</p>
              </div>
              <div className="flex gap-3 items-start">
                <span className="w-5 h-5 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  2
                </span>
                <p>お問い合わせ種別・内容をご記入ください</p>
              </div>
              <div className="flex gap-3 items-start">
                <span className="w-5 h-5 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  3
                </span>
                <p>返信先メールアドレスを入力して送信してください</p>
              </div>
            </div>

            <a
              href={CONTACT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-lg text-sm transition-colors"
            >
              お問い合わせフォームを開く（外部サイト）
            </a>

            <p className="text-xs text-gray-400 mt-3">
              ※ Googleフォームが開きます。Googleアカウントは不要です。
            </p>
          </section>

          {/* 免責事項・プライバシーポリシーへのリンク */}
          <div className="bg-gray-100 rounded-xl p-4 text-xs text-gray-600">
            <p className="mb-2">
              お問い合わせいただいた情報は、ご返答・サイト改善のためにのみ使用します。
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/privacy" className="text-indigo-600 hover:underline">
                プライバシーポリシー
              </Link>
              <Link href="/disclaimer" className="text-indigo-600 hover:underline">
                免責事項
              </Link>
              <Link href="/about" className="text-indigo-600 hover:underline">
                運営者情報
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
