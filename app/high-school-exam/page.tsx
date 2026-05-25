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
  slug: 'high-school-exam',
  title: '不登校でも高校受験できる？内申点・通信制高校・勉強の遅れ対策まとめ',
  description:
    '不登校でも高校受験・進学は可能です。通信制高校の選び方・内申点の扱い・勉強の遅れ対策を、専門サービスの活用法とあわせて解説します。',
  publishedAt: '2025-05-20',
  updatedAt: '2025-05-20',
}

const faqs = [
  {
    id: 'highschool-faq-1',
    question: '不登校だと内申点はどうなりますか？',
    answer:
      '内申点は出席日数・成績・学校活動への参加状況などをもとに評価されます。不登校の場合、内申点が低くなる可能性がありますが、内申点不要・低内申でも受験できる高校（通信制・定時制・一部の全日制）も多くあります。また、私立高校では内申点よりも当日の試験点数を重視する学校もあります。',
  },
  {
    id: 'highschool-faq-2',
    question: '通信制高校と全日制高校、どちらがいいですか？',
    answer:
      '一概には言えません。通信制高校は自分のペースで学べる・卒業しやすい・不登校経験者への理解が深いというメリットがあります。一方、全日制高校は友人関係や学校行事などの体験が得やすいというメリットがあります。お子さんの状態・目標・希望によって最適な選択肢は異なるため、個別に検討することをおすすめします。',
  },
  {
    id: 'highschool-faq-3',
    question: '不登校でも大学受験はできますか？',
    answer:
      '高校を卒業（または卒業認定試験合格）すれば大学受験は可能です。通信制高校からの大学進学実績も増えています。また、高等学校卒業程度認定試験（旧大検）に合格すれば、高校を卒業していなくても大学受験の資格が得られます。',
  },
  {
    id: 'highschool-faq-4',
    question: '勉強の遅れはどうすれば取り戻せますか？',
    answer:
      '「どこでつまずいているか」を正確に把握することが重要です。すらら等のつまずき診断機能があるサービスを使うと、弱点を特定して効率的に学習を進められます。家庭教師の銀河のように不登校専門の個別指導も、高校受験対策として効果的です。',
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

export default function HighSchoolExamPage() {
  const ginga = services.find((s) => s.id === 'ginga')!
  const surara = services.find((s) => s.id === 'surara')!
  const relatedArticles = articles.filter((a) => a.slug !== PAGE.slug).slice(0, 3)
  const pageUrl = `${siteConfig.url}/${PAGE.slug}`

  const breadcrumbJsonLd = generateBreadcrumbJsonLd(
    [
      { label: 'トップ', href: '/' },
      { label: '悩み解決', href: '/category/solution' },
      { label: '不登校と高校受験', href: `/${PAGE.slug}` },
    ],
    siteConfig.url,
  )
  const articleJsonLd = generateArticleJsonLd({
    title: PAGE.title, description: PAGE.description, url: pageUrl,
    datePublished: PAGE.publishedAt, dateModified: PAGE.updatedAt,
    siteName: siteConfig.name, siteUrl: siteConfig.url,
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
            <Link href="/" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors">{siteConfig.name}</Link>
            <nav className="flex items-center gap-4 text-sm text-gray-600">
              <Link href="/ranking" className="hover:text-blue-600">ランキング</Link>
              <Link href="/comparison" className="hover:text-blue-600">比較</Link>
            </nav>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 py-8">
          <nav aria-label="パンくず" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <li><Link href="/" className="hover:text-blue-600">トップ</Link></li>
              <li aria-hidden="true" className="text-gray-300">›</li>
              <li><Link href="/category/solution" className="hover:text-blue-600">悩み解決</Link></li>
              <li aria-hidden="true" className="text-gray-300">›</li>
              <li className="text-gray-800 font-medium">不登校と高校受験</li>
            </ol>
          </nav>

          <article>
            <header className="mb-8">
              {/* アイキャッチ画像 */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1610484826625-ac2be7f1c8c1?w=800&auto=format&fit=crop&q=80"
                alt="ヘッドホンをしてノートにメモを取りながら勉強する中学生"
                width={800}
                height={450}
                className="w-full h-52 sm:h-64 object-cover rounded-2xl mb-6 shadow-sm"
                loading="eager"
              />
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">悩み解決</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">進路・受験</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-3">
                不登校でも高校受験できる？
                <br />
                <span className="text-emerald-600">内申点・通信制高校・勉強の遅れ対策まとめ</span>
              </h1>
              <p className="text-sm text-gray-500 mb-2">更新：{PAGE.updatedAt} ／ {siteConfig.lastConfirmedAt}確認済み</p>
              <p className="text-base text-gray-700 leading-relaxed">{PAGE.description}</p>
            </header>

            {/* 結論 */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-8">
              <p className="font-bold text-emerald-800 mb-2">📋 結論から言うと</p>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                <strong>不登校でも高校受験・高校進学は十分に可能です。</strong>
                通信制高校・定時制高校・一部の私立全日制など、不登校経験者を積極的に受け入れる学校は多くあります。
                大切なのは早めに方針を決め、受験に向けて学習の遅れを取り戻すことです。
              </p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-start gap-2"><span className="text-emerald-500 shrink-0">✓</span>内申点が低くても受験できる高校がある</li>
                <li className="flex items-start gap-2"><span className="text-emerald-500 shrink-0">✓</span>通信制高校は不登校でも卒業しやすい</li>
                <li className="flex items-start gap-2"><span className="text-emerald-500 shrink-0">✓</span>専門の個別指導・オンライン学習で遅れを取り戻せる</li>
              </ul>
            </div>

            {/* セクション1 */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">
                高校受験の選択肢を知る
              </h2>
              <div className="space-y-3">
                {[
                  {
                    title: '通信制高校',
                    badge: '不登校に最も対応',
                    badgeColor: 'bg-emerald-100 text-emerald-700',
                    body: '自分のペースで学習できる。不登校経験者を積極受け入れる学校が多く、卒業率も高い。単位制のため自分のスケジュールで学習できる。サポート校と組み合わせると学習・生活面のサポートが手厚い。',
                  },
                  {
                    title: '定時制高校',
                    badge: '公立で費用を抑えたい方に',
                    badgeColor: 'bg-blue-100 text-blue-700',
                    body: '主に夕方から授業が行われる。公立で授業料が安い。4年間での卒業が一般的。昼間の時間を仕事や学習に充てることができる。',
                  },
                  {
                    title: '全日制高校（私立）',
                    badge: '内申点不問の学校あり',
                    badgeColor: 'bg-amber-100 text-amber-700',
                    body: '一部の私立高校は内申点よりも当日の学力試験を重視する。不登校経験者への理解が深い学校を選ぶと良い。事前に学校の募集要項や面接傾向を確認することが重要。',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-gray-900 text-sm">{item.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${item.badgeColor}`}>{item.badge}</span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* セクション2 */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">
                勉強の遅れを取り戻す方法
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                高校受験を目指すには、まず「どの教科・どの単元でつまずいているか」を把握することが大切です。やみくもに問題集を進めるよりも、弱点を特定して集中的に補強する方が効率的です。
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <h3 className="font-bold text-emerald-800 text-sm mb-2">オンライン学習サービス</h3>
                  <ul className="space-y-1 text-xs text-gray-700">
                    <li className="flex items-start gap-1.5"><span className="text-emerald-500 shrink-0">◎</span>つまずき診断で弱点を特定</li>
                    <li className="flex items-start gap-1.5"><span className="text-emerald-500 shrink-0">◎</span>自分のペースで学習できる</li>
                    <li className="flex items-start gap-1.5"><span className="text-emerald-500 shrink-0">◎</span>学校に行かなくていい</li>
                  </ul>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                  <h3 className="font-bold text-purple-800 text-sm mb-2">不登校専門の家庭教師</h3>
                  <ul className="space-y-1 text-xs text-gray-700">
                    <li className="flex items-start gap-1.5"><span className="text-purple-500 shrink-0">◎</span>お子さんのペースに合った個別指導</li>
                    <li className="flex items-start gap-1.5"><span className="text-purple-500 shrink-0">◎</span>受験校選びのアドバイスも可能</li>
                    <li className="flex items-start gap-1.5"><span className="text-purple-500 shrink-0">◎</span>モチベーション維持をサポート</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 高校受験サポートサービスCTA */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">
                高校受験サポートに強いサービス
              </h2>

              {/* 銀河 */}
              <div className={`border-2 rounded-2xl p-5 mb-4 ${ginga.bgColor} ${ginga.borderColor}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center font-bold text-sm ${ginga.themeColor}`}>
                    {ginga.logoText.slice(0, 2)}
                  </div>
                  <div>
                    <p className={`font-bold ${ginga.themeColor}`}>{ginga.name}</p>
                    <p className="text-xs text-gray-500">{ginga.rankLabel}</p>
                  </div>
                  <span className="ml-auto text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full font-bold">受験対策◎</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  不登校専門の家庭教師サービス。高校受験対策・内申点の補い方・受験校選びまで、個別指導で一貫サポート。料金は個別見積もりのため、まず無料相談から。
                </p>
                <CtaButton
                  serviceId={ginga.id}
                  serviceName={ginga.shortName}
                  type="contact"
                  ctaColor={ginga.ctaColor}
                  ctaHoverColor={ginga.ctaHoverColor}
                  label="無料相談で高校受験サポートの詳細を確認する"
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
                  <span className="ml-auto text-xs bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">基礎固めに最適</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  つまずき診断で弱点を特定し、小学校レベルの基礎から中学受験レベルまで対応。まず基礎を固めたい方に最適。無料体験で実際の学習フローを確認できます。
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
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-emerald-500 pl-3 mb-4">よくある質問</h2>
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
              <p className="text-xs text-emerald-200 mb-2">高校受験・学習サポートを探す</p>
              <h2 className="text-lg font-bold mb-3">まずは詳細・無料相談を確認する</h2>
              <div className="flex flex-col gap-2 max-w-sm mx-auto">
                <CtaButton
                  serviceId={ginga.id}
                  serviceName={ginga.shortName}
                  type="contact"
                  ctaColor={ginga.ctaColor}
                  ctaHoverColor={ginga.ctaHoverColor}
                  label="家庭教師の銀河に無料相談する"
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
              <p>本記事の情報は{PAGE.updatedAt}時点のものです。入試制度・サービス内容は変更される場合があります。必ず各公式サイトおよび志望校でご確認ください。</p>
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
