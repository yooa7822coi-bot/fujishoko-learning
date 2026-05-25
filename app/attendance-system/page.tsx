import type { Metadata } from 'next'
import Link from 'next/link'
import { services } from '@/data/services'
import { articles } from '@/data/articles'
import { siteConfig } from '@/data/site'
import { CtaButton } from '@/components/ui/CtaButton'
import { getCtaLabelByContext } from '@/lib/affiliateLinks'
import {
  generateBreadcrumbJsonLd,
  generateArticleJsonLd,
  generateFaqJsonLd,
} from '@/lib/structuredData'

const PAGE = {
  slug: 'attendance-system',
  title: '不登校でも出席扱いになる方法｜文科省通知から申請手順まで解説',
  description:
    '不登校の子が出席扱いになるための条件・申請方法・必要書類を分かりやすく解説。オンライン学習サービスとの組み合わせ方も紹介します。',
  publishedAt: '2025-05-20',
  updatedAt: '2025-05-20',
}

const faqs = [
  {
    id: 'attendance-faq-1',
    question: '出席扱いになるには何が必要ですか？',
    answer:
      '保護者が学校長に「出席扱い申請」を提出し、学校が承認することが必要です。文科省の2023年通知では、ICTを活用した在宅学習も出席扱いの対象となっています。具体的な条件は学校・教育委員会により異なるため、まず担任や教頭に相談してください。',
  },
  {
    id: 'attendance-faq-2',
    question: 'オンライン学習サービスを使えば必ず出席扱いになりますか？',
    answer:
      'サービスを使うだけで自動的に出席扱いになるわけではありません。学校長の承認が必要です。ただし、クラスジャパン小中学園のように出席扱い申請のサポートを提供しているサービスを利用することで、申請がスムーズになる場合があります。',
  },
  {
    id: 'attendance-faq-3',
    question: '小学生でも出席扱いになれますか？',
    answer:
      'はい、小学生も対象です。文科省通知は小・中学生を対象としています。ただし、学校によって対応が異なるため、在籍している学校に直接確認することを推奨します。',
  },
  {
    id: 'attendance-faq-4',
    question: '出席扱い申請は親が行うのですか？',
    answer:
      '基本的には保護者が学校長へ申請します。サービス事業者（クラスジャパンなど）が申請書類の作成をサポートしてくれる場合もあります。申請後は学校・教育委員会が審査します。',
  },
]

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: `${siteConfig.url}/${PAGE.slug}` },
  openGraph: {
    type: 'article',
    locale: 'ja_JP',
    url: `${siteConfig.url}/${PAGE.slug}`,
    siteName: siteConfig.name,
    title: PAGE.title,
    description: PAGE.description,
  },
}

export default function AttendanceSystemPage() {
  const classJapan = services.find((s) => s.id === 'class-japan')!
  const surara = services.find((s) => s.id === 'surara')!
  const relatedArticles = articles.filter((a) => a.slug !== PAGE.slug).slice(0, 3)
  const pageUrl = `${siteConfig.url}/${PAGE.slug}`

  const breadcrumbJsonLd = generateBreadcrumbJsonLd(
    [
      { label: 'トップ', href: '/' },
      { label: '悩み解決', href: '/category/solution' },
      { label: '出席扱い制度の解説', href: `/${PAGE.slug}` },
    ],
    siteConfig.url,
  )
  const articleJsonLd = generateArticleJsonLd({
    title: PAGE.title,
    description: PAGE.description,
    url: pageUrl,
    datePublished: PAGE.publishedAt,
    dateModified: PAGE.updatedAt,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
  })
  const faqJsonLd = generateFaqJsonLd(faqs)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors">
              {siteConfig.name}
            </Link>
            <nav className="flex items-center gap-4 text-sm text-gray-600">
              <Link href="/ranking" className="hover:text-blue-600 transition-colors">ランキング</Link>
              <Link href="/comparison" className="hover:text-blue-600 transition-colors">比較</Link>
            </nav>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 py-8">
          {/* パンくず */}
          <nav aria-label="パンくず" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <li><Link href="/" className="hover:text-blue-600">トップ</Link></li>
              <li aria-hidden="true" className="text-gray-300">›</li>
              <li><Link href="/category/solution" className="hover:text-blue-600">悩み解決</Link></li>
              <li aria-hidden="true" className="text-gray-300">›</li>
              <li className="text-gray-800 font-medium">出席扱い制度</li>
            </ol>
          </nav>

          <article>
            {/* ヘッダー */}
            <header className="mb-8">
              {/* アイキャッチ画像 */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1525829528215-ffae12a76ac8?w=800&auto=format&fit=crop&q=80"
                alt="自宅でタブレットを使って学ぶ子ども"
                width={800}
                height={450}
                className="w-full h-52 sm:h-64 object-cover rounded-2xl mb-6 shadow-sm"
                loading="eager"
              />
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">悩み解決</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">制度解説</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-3">
                不登校でも出席扱いになる方法
                <br />
                <span className="text-emerald-600">文科省通知から申請手順まで解説</span>
              </h1>
              <p className="text-sm text-gray-500 mb-2">
                更新：{PAGE.updatedAt} ／ {siteConfig.lastConfirmedAt}確認済み
              </p>
              <p className="text-base text-gray-700 leading-relaxed">{PAGE.description}</p>
            </header>

            {/* 結論ボックス */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-8">
              <p className="font-bold text-emerald-800 mb-2">📋 この記事でわかること</p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-start gap-2"><span className="text-emerald-500 shrink-0">✓</span>出席扱いの法的根拠（文科省2023年通知）</li>
                <li className="flex items-start gap-2"><span className="text-emerald-500 shrink-0">✓</span>出席扱いになるための4つの条件</li>
                <li className="flex items-start gap-2"><span className="text-emerald-500 shrink-0">✓</span>申請の流れと学校への伝え方</li>
                <li className="flex items-start gap-2"><span className="text-emerald-500 shrink-0">✓</span>出席扱い対応のオンライン学習サービス</li>
              </ul>
            </div>

            {/* セクション1 */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">
                出席扱いの法的根拠
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                文部科学省は2023年3月、「不登校児童生徒が自宅においてICT等を活用した学習活動を行った場合の指導要録上の出欠の取扱い等について」という通知を発出しました。この通知により、<strong>条件を満たしたオンライン学習が出席扱いの対象</strong>となりました。
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800 mb-4">
                <p className="font-bold mb-1">文科省通知のポイント（2023年3月）</p>
                <ul className="space-y-1">
                  <li>・ICTを活用した在宅学習が出席扱いの対象になりうる</li>
                  <li>・保護者と学校（学校長）の間で合意が必要</li>
                  <li>・学習状況の報告・記録が求められる</li>
                  <li>・対象は義務教育（小学校・中学校）</li>
                </ul>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                ただし、この通知はあくまで「可能性を認めた」ものであり、<strong>最終的な判断は各学校長</strong>に委ねられています。学校・教育委員会によって対応が異なるため、まず担任または教頭に相談することが第一歩です。
              </p>
            </section>

            {/* セクション2 */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">
                出席扱いになるための4つの条件
              </h2>
              <div className="space-y-3">
                {[
                  { num: 1, title: '保護者と学校長の合意', body: '保護者が学校に対して「出席扱いの申請」を行い、学校長が承認することが必要です。書面での申請が一般的です。' },
                  { num: 2, title: 'ICTを活用した学習活動', body: '単に動画を視聴するだけでなく、インタラクティブな学習・課題提出・進捗記録ができるサービスを使うことが望ましいとされています。' },
                  { num: 3, title: '学習状況の報告', body: '週・月単位で学習記録を学校へ報告する必要があります。サービス事業者から学校へ直接レポートを提出できる仕組みがあると便利です。' },
                  { num: 4, title: '医療機関との連携（場合による）', body: '医療的な支援が必要な場合は、医師・カウンセラーの意見書が求められることもあります。学校に事前確認してください。' },
                ].map((item) => (
                  <div key={item.num} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4">
                    <span className="shrink-0 w-8 h-8 bg-emerald-600 text-white font-bold text-sm rounded-full flex items-center justify-center">{item.num}</span>
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                      <p className="text-xs text-gray-600 leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* セクション3 */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">
                申請の流れ（ステップ解説）
              </h2>
              <div className="space-y-3">
                {[
                  { step: 'STEP 1', title: '担任・教頭に相談', body: '「出席扱いの申請をしたい」と伝えます。学校の対応方針を確認し、必要書類を聞きます。' },
                  { step: 'STEP 2', title: 'オンライン学習サービスを選ぶ', body: '学校が認める条件（ICT活用・学習報告機能）を満たすサービスを選びます。' },
                  { step: 'STEP 3', title: '申請書類を作成・提出', body: '保護者が学校長宛てに申請書を提出します。サービス事業者がサポートしてくれる場合もあります。' },
                  { step: 'STEP 4', title: '学習開始・報告を継続', body: '承認後は学習を開始し、定期的に学習記録を学校へ報告します。' },
                ].map((item) => (
                  <div key={item.step} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4">
                    <span className="shrink-0 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full whitespace-nowrap h-fit">{item.step}</span>
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                      <p className="text-xs text-gray-600 leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 出席扱い対応サービスCTA */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">
                出席扱いに対応しているサービス
              </h2>
              <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                以下のサービスは出席扱い申請のサポートに対応しています。申請書類の作成支援や学校への学習報告など、手続きをサポートしてくれるため、初めての方にも安心です。
              </p>

              {/* クラスジャパン（出席扱いに最も強い） */}
              <div className={`border-2 rounded-2xl p-5 mb-4 ${classJapan.bgColor} ${classJapan.borderColor}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center font-bold text-sm ${classJapan.themeColor}`}>
                    {classJapan.logoText.slice(0, 2)}
                  </div>
                  <div>
                    <p className={`font-bold ${classJapan.themeColor}`}>{classJapan.name}</p>
                    <p className="text-xs text-gray-500">{classJapan.rankLabel}</p>
                  </div>
                  <span className="ml-auto text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-bold">出席扱い◎</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  文科省通知に基づく出席扱い申請サポートを公式に提供。学校への学習報告書も事業者側が作成するため、保護者の負担が少ないのが特徴です。
                </p>
                <CtaButton
                  serviceId={classJapan.id}
                  serviceName={classJapan.shortName}
                  type="document"
                  ctaColor={classJapan.ctaColor}
                  ctaHoverColor={classJapan.ctaHoverColor}
                  label="出席扱いの詳細・資料を無料で請求する"
                />
              </div>

              {/* すらら */}
              <div className={`border-2 rounded-2xl p-5 ${surara.bgColor} ${surara.borderColor}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center font-bold text-sm ${surara.themeColor}`}>
                    {surara.logoText.slice(0, 2)}
                  </div>
                  <div>
                    <p className={`font-bold ${surara.themeColor}`}>{surara.name}</p>
                    <p className="text-xs text-gray-500">{surara.rankLabel}</p>
                  </div>
                  <span className="ml-auto text-xs bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">出席扱い対応</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  ICTを活用した学習記録・進捗管理機能を持つ。出席扱いの条件を満たす学習記録の提出が可能。発達特性のある子にも対応しています。
                </p>
                <CtaButton
                  serviceId={surara.id}
                  serviceName={surara.shortName}
                  type="trial"
                  ctaColor={surara.ctaColor}
                  ctaHoverColor={surara.ctaHoverColor}
                  label={getCtaLabelByContext('trial', surara.shortName, 'ranking')}
                />
              </div>

              <p className="text-xs text-gray-400 text-center mt-3">
                ※ 本リンクはアフィリエイト広告を含みます。掲載情報は{siteConfig.lastConfirmedAt}確認時点のものです。
              </p>
            </section>

            {/* FAQ */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">
                よくある質問
              </h2>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details key={faq.question} className="bg-white border border-gray-200 rounded-xl overflow-hidden group">
                    <summary className="px-5 py-4 cursor-pointer font-medium text-gray-900 text-sm flex items-center justify-between hover:bg-gray-50">
                      <span>Q. {faq.question}</span>
                      <span className="text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2">▼</span>
                    </summary>
                    <div className="bg-emerald-50 border-t border-gray-200 px-5 py-4">
                      <p className="text-sm text-gray-700 leading-relaxed">A. {faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* 記事末尾CTA */}
            <section className="mb-10 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-6 text-center text-white">
              <p className="text-xs text-emerald-200 mb-2">出席扱いに対応したサービスを探す</p>
              <h2 className="text-lg font-bold mb-3">まずは資料・詳細を確認する</h2>
              <p className="text-xs text-emerald-100 leading-relaxed mb-5">
                出席扱いへの対応状況は各サービスにより異なります。<br />
                公式サイトで最新情報をご確認ください。
              </p>
              <div className="flex flex-col gap-2 max-w-sm mx-auto">
                <CtaButton
                  serviceId={classJapan.id}
                  serviceName={classJapan.shortName}
                  type="document"
                  ctaColor={classJapan.ctaColor}
                  ctaHoverColor={classJapan.ctaHoverColor}
                  label="クラスジャパンの資料を無料で請求する"
                />
                <CtaButton
                  serviceId={surara.id}
                  serviceName={surara.shortName}
                  type="trial"
                  ctaColor={surara.ctaColor}
                  ctaHoverColor={surara.ctaHoverColor}
                  label={getCtaLabelByContext('trial', surara.shortName, 'article-end')}
                  variant="secondary"
                  className="text-white border-white"
                />
              </div>
              <p className="text-xs text-emerald-300 mt-3">※ アフィリエイト広告を含みます</p>
            </section>

            {/* 関連記事 */}
            <section className="mb-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">関連記事</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedArticles.map((a) => (
                  <Link key={a.slug} href={`/${a.slug}`}
                    className="group bg-white border border-gray-200 rounded-xl p-4 hover:border-emerald-300 hover:shadow-sm transition-all block"
                  >
                    <span className="text-xs text-emerald-600 font-medium mb-1 block">{a.category}</span>
                    <p className="font-bold text-gray-900 text-sm leading-snug group-hover:text-emerald-700 line-clamp-2">{a.title}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Link href="/ranking" className="inline-block bg-gray-100 text-gray-700 text-sm font-bold px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors">
                  おすすめランキングを見る →
                </Link>
              </div>
            </section>

            <div className="border-t border-gray-200 pt-4 text-xs text-gray-400 leading-relaxed">
              <p>本記事の情報は{PAGE.updatedAt}時点のものです。制度・サービス内容は変更される場合があります。必ず各公式サイトおよび在籍校でご確認ください。</p>
            </div>
          </article>
        </main>

        <footer className="mt-12 border-t border-gray-200 bg-white">
          <div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-gray-500">
            <p className="mb-1">{siteConfig.affiliateDisclosure}</p>
            <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          </div>
        </footer>
      </div>
    </>
  )
}
