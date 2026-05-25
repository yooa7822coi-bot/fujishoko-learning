import type { Metadata } from 'next'
import Link from 'next/link'
import { getAffiliateUrl } from '@/lib/affiliateLinks'
import { siteConfig } from '@/data/site'

export const metadata: Metadata = {
  title: 'ADHDの子に合うオンライン学習サービス3選｜続けやすい学習方法を解説',
  description:
    'ADHDや学習障害のある不登校の子に向いているオンライン学習サービスを比較・解説。集中しやすい学習環境・ゲーム感覚で進められるサービス・個別対応のサービスを紹介します。',
  alternates: {
    canonical: `${siteConfig.url}/adhd-learning`,
  },
  openGraph: {
    title: 'ADHDの子に合うオンライン学習サービス3選｜続けやすい学習方法を解説',
    description:
      'ADHDや学習障害のある不登校の子に向いているオンライン学習サービスを比較・解説します。',
    url: `${siteConfig.url}/adhd-learning`,
    type: 'article',
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'トップ', item: siteConfig.url },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'ADHDの子に合うオンライン学習',
      item: `${siteConfig.url}/adhd-learning`,
    },
  ],
}

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'ADHDの子に合うオンライン学習サービス3選｜続けやすい学習方法を解説',
  description:
    'ADHDや学習障害のある不登校の子に向いているオンライン学習サービスを比較・解説します。',
  url: `${siteConfig.url}/adhd-learning`,
  publisher: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  datePublished: '2025-04-01',
  dateModified: '2025-05-01',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'ADHDの子にはどんな学習環境が向いていますか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '短い単元で区切られたeラーニング型が向いています。すららは1単元5〜15分程度で設計されており、飽きにくい構成です。また、自分のペースで進められ、間違えても繰り返せる環境が集中しやすいとされています。',
      },
    },
    {
      '@type': 'Question',
      name: 'すららはADHDの子に対応していますか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'すららはADHDや学習障害（LD）の子どもを正式にサポート対象として掲げており、学習支援員の資格を持つスタッフが在籍しています。AIが学習ペースを分析し、つまずきを早期に発見するシステムも備えています。',
      },
    },
    {
      '@type': 'Question',
      name: '家庭教師と通信教材、どちらがADHDの子に向いていますか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'どちらにも利点があります。家庭教師（銀河など）は1対1でその子に合わせた声かけができるため、集中しやすい子が多いです。通信教材（すらら）は自分のペースで進められ、人目を気にしないメリットがあります。お子さんの特性や好みに合わせて選ぶとよいでしょう。',
      },
    },
    {
      '@type': 'Question',
      name: '発達障害の診断がなくても使えますか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'はい、診断書がなくても利用できます。すらら・クラスジャパン・家庭教師の銀河はいずれも診断の有無にかかわらず受け入れています。お子さんの「勉強がつらい」「集中できない」という状況に合わせてサービスを選んでください。',
      },
    },
  ],
}

export default function AdhdLearningPage() {
  const suraraTrialUrl = getAffiliateUrl('surara', 'trial')
  const suraraDocUrl = getAffiliateUrl('surara', 'document')
  const gingaContactUrl = getAffiliateUrl('ginga', 'contact')
  const classJapanDocUrl = getAffiliateUrl('class-japan', 'document')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ヘッダー */}
      <header className="bg-indigo-700 text-white py-3 px-4 text-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-bold hover:opacity-80">
            不登校オンライン学習比較
          </Link>
          <Link
            href="/ranking"
            className="bg-white text-indigo-700 px-3 py-1 rounded text-xs font-bold hover:bg-indigo-50"
          >
            ランキングを見る
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* パンくずリスト */}
        <nav aria-label="パンくずリスト" className="text-sm text-gray-500 mb-6">
          <ol className="flex flex-wrap gap-1 items-center">
            <li>
              <Link href="/" className="hover:text-indigo-600">
                トップ
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li className="text-gray-700 font-medium">ADHDの子に合うオンライン学習</li>
          </ol>
        </nav>

        <article>
          {/* タイトル */}
          <header className="mb-8">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded">
                ADHD
              </span>
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">
                発達障害
              </span>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                ガイド
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
              ADHDの子に合うオンライン学習サービス3選<br className="hidden sm:inline" />
              ｜続けやすい学習方法を解説
            </h1>
            <p className="text-gray-600 leading-relaxed">
              ADHDや学習障害（LD）のある不登校の子どもは、「集中が続かない」「同じミスを繰り返す」「好きなことには集中できる」という特性を持つことが多いです。
              この記事では、そのような特性に配慮した設計のオンライン学習サービスを紹介します。
            </p>
            <p className="text-xs text-gray-400 mt-3">読了時間：約9分</p>
          </header>

          {/* ヒーロー画像 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1637195141546-2469a5312504?w=800&auto=format&fit=crop&q=80"
            alt="カラフルな環境で楽しく学ぶ子ども"
            width={800}
            height={450}
            className="w-full h-52 sm:h-64 object-cover rounded-2xl mb-6 shadow-sm"
            loading="eager"
          />

          {/* リード：ADHDの子の学習の悩み */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-purple-400">
              ADHDの子が学習で困りやすいポイント
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              ADHDの子どもが学校の授業についていけなくなりやすい背景には、特性と学習環境のミスマッチがあることが多いです。
              主な困りポイントを整理すると、次のようなものが挙げられます。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                {
                  icon: '⏱️',
                  title: '集中力が続かない',
                  desc: '45〜50分の一斉授業は、ADHDの子にとって長すぎることがあります。',
                },
                {
                  icon: '📖',
                  title: '読み書きが苦手（LD合併）',
                  desc: '文字の読み書きに困難を抱える場合、テキスト中心の学習は疲れやすいです。',
                },
                {
                  icon: '🔄',
                  title: '同じことが繰り返せない',
                  desc: '理解できても繰り返し練習が苦手で、定着しにくいことがあります。',
                },
                {
                  icon: '👥',
                  title: '人目が気になる',
                  desc: '間違えることへの恥ずかしさや、他者の視線が気になってしまう場合もあります。',
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-3 bg-gray-50 rounded-lg p-3">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{item.title}</p>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              オンライン学習は「自分のペースで進められる」「間違えても人目がない」「短い単元で区切られている」という特性があり、
              ADHDの子にとって学びやすい環境になりやすいです。
            </p>
          </section>

          {/* ADHDに向いている学習サービスの特徴 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-purple-400">
              ADHDの子に向いているサービスの特徴
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                {
                  title: '短い単元で区切られている',
                  desc: '1単元5〜15分程度で完結するため、集中が切れる前に達成感を得られます。',
                  good: true,
                },
                {
                  title: 'アニメ・音声・ゲーム要素がある',
                  desc: 'テキストだけでなく映像・音声・インタラクションがある教材は飽きにくいです。',
                  good: true,
                },
                {
                  title: 'つまずきを自動検知してくれる',
                  desc: 'AIが苦手を発見してくれると、本人も保護者も対処しやすくなります。',
                  good: true,
                },
                {
                  title: '1対1で個別に進める',
                  desc: '家庭教師のような1対1対応は、その子のペースに合わせた声かけができます。',
                  good: true,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border border-green-200 bg-green-50 rounded-lg p-4"
                >
                  <div className="flex items-start gap-2 mb-1">
                    <span className="text-green-600 font-bold text-lg">✓</span>
                    <p className="font-bold text-gray-800 text-sm">{item.title}</p>
                  </div>
                  <p className="text-gray-600 text-sm pl-6">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* おすすめサービス3選 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-purple-400">
              ADHDの子におすすめのオンライン学習サービス3選
            </h2>

            {/* すらら */}
            <div className="border-2 border-indigo-300 rounded-xl overflow-hidden mb-8">
              <div className="bg-indigo-600 text-white px-5 py-3 flex items-center gap-3">
                <span className="bg-yellow-400 text-indigo-900 text-xs font-black px-2 py-1 rounded">
                  第1位
                </span>
                <h3 className="font-bold text-lg">すらら</h3>
                <span className="text-indigo-200 text-sm">（eラーニング型）</span>
              </div>
              <div className="p-5">
                <p className="text-gray-700 leading-relaxed mb-4">
                  すららは、ADHDや学習障害（LD）のある子どもを正式にサポート対象として掲げている数少ないオンライン学習サービスです。
                  学習支援員の資格を持つスタッフが在籍しており、発達特性に関する相談にも対応しています。
                </p>
                <div className="bg-indigo-50 rounded-lg p-4 mb-5">
                  <p className="font-bold text-indigo-800 text-sm mb-2">ADHDの子に向いている理由</p>
                  <ul className="space-y-2">
                    {[
                      'アニメキャラクターが解説するため、テキスト読解が苦手でも進めやすい',
                      '1単元が短く設計されており、途中でやめても再開しやすい',
                      'AIが苦手単元を分析し、繰り返し学習を自動提案',
                      '保護者が学習状況をリアルタイムで確認できる管理機能あり',
                      '発達障害・学習障害への理解があるスタッフによる学習相談',
                    ].map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-gray-700">
                        <span className="text-indigo-500 flex-shrink-0">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 料金 */}
                <div className="bg-gray-50 rounded-lg p-4 mb-5 text-sm">
                  <p className="font-bold text-gray-700 mb-2">料金（税込）</p>
                  <div className="grid grid-cols-2 gap-2 text-gray-600">
                    <div>
                      <p className="text-xs text-gray-500">小・中学生</p>
                      <p className="font-bold text-gray-800">8,800円〜/月</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">無料体験</p>
                      <p className="font-bold text-gray-800">あり</p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={suraraTrialUrl}
                    target="_blank"
                    rel="nofollow noopener sponsored"
                    data-service="surara"
                    data-cta-type="trial"
                    data-position="after-merits"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg text-center text-sm transition-colors"
                  >
                    すららの無料体験を確認する
                  </a>
                  <a
                    href={suraraDocUrl}
                    target="_blank"
                    rel="nofollow noopener sponsored"
                    data-service="surara"
                    data-cta-type="document"
                    data-position="after-merits"
                    className="flex-1 border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-bold py-3 px-4 rounded-lg text-center text-sm transition-colors"
                  >
                    資料請求（無料）
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  ※ 広告を含みます
                </p>
              </div>
            </div>

            {/* 家庭教師の銀河 */}
            <div className="border-2 border-amber-300 rounded-xl overflow-hidden mb-8">
              <div className="bg-amber-500 text-white px-5 py-3 flex items-center gap-3">
                <span className="bg-white text-amber-700 text-xs font-black px-2 py-1 rounded">
                  第2位
                </span>
                <h3 className="font-bold text-lg">家庭教師の銀河</h3>
                <span className="text-amber-100 text-sm">（1対1家庭教師型）</span>
              </div>
              <div className="p-5">
                <p className="text-gray-700 leading-relaxed mb-4">
                  家庭教師の銀河は、不登校・発達障害への対応実績が豊富な家庭教師サービスです。
                  1対1の指導のため、その子の集中力・理解度に合わせてリアルタイムに授業を調整できます。
                </p>
                <div className="bg-amber-50 rounded-lg p-4 mb-5">
                  <p className="font-bold text-amber-800 text-sm mb-2">ADHDの子に向いている理由</p>
                  <ul className="space-y-2">
                    {[
                      '先生1人・生徒1人のマンツーマンで、集中しやすい環境',
                      '集中が切れたとき、先生がすぐに声かけや方向転換ができる',
                      '得意・不得意に合わせて教材や進め方を毎回カスタマイズ',
                      '勉強嫌い・自信を失った子への対応実績が多数あり',
                      'オンラインのため、自室で受講でき移動ストレスがない',
                    ].map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-gray-700">
                        <span className="text-amber-500 flex-shrink-0">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-5 text-sm">
                  <p className="font-bold text-gray-700 mb-2">料金</p>
                  <div className="grid grid-cols-2 gap-2 text-gray-600">
                    <div>
                      <p className="text-xs text-gray-500">指導料</p>
                      <p className="font-bold text-gray-800">面談後に提案</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">無料相談</p>
                      <p className="font-bold text-gray-800">あり（体験授業も）</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={gingaContactUrl}
                    target="_blank"
                    rel="nofollow noopener sponsored"
                    data-service="ginga"
                    data-cta-type="contact"
                    data-position="after-merits"
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-lg text-center text-sm transition-colors"
                  >
                    無料相談・体験授業を申し込む
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  ※ 広告を含みます
                </p>
              </div>
            </div>

            {/* クラスジャパン */}
            <div className="border-2 border-green-300 rounded-xl overflow-hidden mb-8">
              <div className="bg-green-600 text-white px-5 py-3 flex items-center gap-3">
                <span className="bg-white text-green-700 text-xs font-black px-2 py-1 rounded">
                  第3位
                </span>
                <h3 className="font-bold text-lg">クラスジャパン小中学園</h3>
                <span className="text-green-100 text-sm">（出席扱い対応型）</span>
              </div>
              <div className="p-5">
                <p className="text-gray-700 leading-relaxed mb-4">
                  クラスジャパンは、不登校の子どもの出席扱いに対応したオンラインフリースクールです。
                  自分のペースで学べる環境と、先生との個別関わりが両立しています。
                </p>
                <div className="bg-green-50 rounded-lg p-4 mb-5">
                  <p className="font-bold text-green-800 text-sm mb-2">ADHDの子に向いている理由</p>
                  <ul className="space-y-2">
                    {[
                      '好きな科目・時間帯から始められる柔軟なカリキュラム',
                      '少人数・オンラインで、集団のプレッシャーなく参加できる',
                      '学習進度を先生が管理してくれるため、放置にならない',
                      '出席扱いになるため、内申点・進学にも対応可能',
                    ].map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-gray-700">
                        <span className="text-green-600 flex-shrink-0">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-5 text-sm">
                  <div className="grid grid-cols-2 gap-2 text-gray-600">
                    <div>
                      <p className="text-xs text-gray-500">月額料金</p>
                      <p className="font-bold text-gray-800">29,700円〜/月</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">資料請求</p>
                      <p className="font-bold text-gray-800">無料</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={classJapanDocUrl}
                    target="_blank"
                    rel="nofollow noopener sponsored"
                    data-service="class-japan"
                    data-cta-type="document"
                    data-position="after-merits"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg text-center text-sm transition-colors"
                  >
                    クラスジャパンの資料を見る
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  ※ 広告を含みます
                </p>
              </div>
            </div>
          </section>

          {/* 比較表 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-purple-400">
              3サービスのADHD対応 比較表
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="py-3 px-4 text-left font-bold text-gray-700 w-36">比較項目</th>
                    <th className="py-3 px-4 text-center font-bold text-indigo-700">すらら</th>
                    <th className="py-3 px-4 text-center font-bold text-amber-700">銀河</th>
                    <th className="py-3 px-4 text-center font-bold text-green-700">クラスジャパン</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: '形式',
                      surara: 'eラーニング（AI）',
                      ginga: '1対1家庭教師',
                      classJapan: 'オンラインフリースクール',
                    },
                    {
                      label: 'ADHD・LD対応',
                      surara: '◎ 公式対応・専門スタッフ',
                      ginga: '◯ 実績あり',
                      classJapan: '◯ 柔軟対応',
                    },
                    {
                      label: '短い単元設計',
                      surara: '◎ 5〜15分',
                      ginga: '◯ 柔軟調整可',
                      classJapan: '◯ 自由度高め',
                    },
                    {
                      label: '保護者サポート',
                      surara: '◎ 管理画面・相談',
                      ginga: '◯ 定期報告',
                      classJapan: '◯ 担任制',
                    },
                    {
                      label: '出席扱い対応',
                      surara: '◯ 条件あり',
                      ginga: '△ 学校次第',
                      classJapan: '◎ 正式対応',
                    },
                    {
                      label: '月額費用',
                      surara: '8,800円〜',
                      ginga: '要相談',
                      classJapan: '29,700円〜',
                    },
                  ].map((row, i) => (
                    <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="py-3 px-4 font-medium text-gray-700">{row.label}</td>
                      <td className="py-3 px-4 text-center text-gray-700">{row.surara}</td>
                      <td className="py-3 px-4 text-center text-gray-700">{row.ginga}</td>
                      <td className="py-3 px-4 text-center text-gray-700">{row.classJapan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 選び方ガイド */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-purple-400">
              お子さんに合ったサービスの選び方
            </h2>
            <div className="space-y-4">
              {[
                {
                  condition: 'とにかく自分のペースで学びたい・まず学習習慣をつけたい',
                  recommend: 'すらら',
                  reason: 'AIが個別最適化してくれるため、保護者が毎日管理しなくても続けやすい。',
                  color: 'indigo',
                },
                {
                  condition: '集中力が長続きせず、声かけが必要なタイプ',
                  recommend: '家庭教師の銀河',
                  reason: '1対1で先生がリアルタイムに対応してくれるため、集中しやすい。',
                  color: 'amber',
                },
                {
                  condition: '出席扱いにしたい・少しずつ対人関係も育てたい',
                  recommend: 'クラスジャパン',
                  reason: '出席扱いに対応しており、少人数のオンライン環境で関わりも持てる。',
                  color: 'green',
                },
              ].map((item) => (
                <div
                  key={item.condition}
                  className={`border-l-4 border-${item.color}-400 bg-${item.color}-50 rounded-r-lg p-4`}
                >
                  <p className="text-xs text-gray-500 mb-1">こんな場合は</p>
                  <p className="font-bold text-gray-800 text-sm mb-2">「{item.condition}」</p>
                  <p className="text-gray-700 text-sm">
                    <span className={`font-bold text-${item.color}-700`}>→ {item.recommend}</span>
                    　{item.reason}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 中間CTA */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6 mb-10">
            <p className="font-bold text-gray-800 mb-1 text-center">
              ADHDの子の学習に悩んでいる方へ
            </p>
            <p className="text-gray-600 text-sm text-center mb-4">
              まずは無料体験や資料で、お子さんに合うか確認してみてください。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={suraraTrialUrl}
                target="_blank"
                rel="nofollow noopener sponsored"
                data-service="surara"
                data-cta-type="trial"
                data-position="article-end"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg text-center text-sm transition-colors"
              >
                すらら公式サイトで詳細を確認する
              </a>
              <a
                href={gingaContactUrl}
                target="_blank"
                rel="nofollow noopener sponsored"
                data-service="ginga"
                data-cta-type="contact"
                data-position="article-end"
                className="border-2 border-amber-500 text-amber-600 hover:bg-amber-50 font-bold py-3 px-6 rounded-lg text-center text-sm transition-colors"
              >
                銀河の無料相談を申し込む
              </a>
            </div>
            <p className="text-xs text-gray-400 mt-3 text-center">※ 広告を含みます</p>
          </div>

          {/* 保護者向けアドバイス */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-purple-400">
              保護者ができるサポートのポイント
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              サービスを選ぶだけでなく、家庭でのサポートも学習継続に大きく影響します。
              ADHDの子の学習支援で効果的とされているポイントを紹介します。
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: '学習時間を短く設定する',
                  desc: '最初は1日15〜20分から始め、慣れてきたら少しずつ伸ばします。長時間を強制しないことが継続の鍵です。',
                },
                {
                  title: 'できたことを具体的にほめる',
                  desc: '「えらい」より「今日10問解けたね」など具体的なほめ方が効果的です。達成感が次の動機になります。',
                },
                {
                  title: 'ルーティンを作る',
                  desc: '「おやつの後に15分」など、毎日同じタイミングに学習する習慣を作ると継続しやすくなります。',
                },
                {
                  title: '無理に椅子に座らせない',
                  desc: 'ADHDの子は姿勢保持が難しい場合も。立って学習・床で寝転んで学習でも、内容が身につけばOKです。',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                  <p className="font-bold text-gray-800 text-sm mb-2">💡 {item.title}</p>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-purple-400">
              よくある質問
            </h2>
            <div className="space-y-3">
              {[
                {
                  q: 'ADHDの子にはどんな学習環境が向いていますか？',
                  a: '短い単元で区切られたeラーニング型が向いています。すららは1単元5〜15分程度で設計されており、飽きにくい構成です。また、自分のペースで進められ、間違えても繰り返せる環境が集中しやすいとされています。',
                },
                {
                  q: 'すららはADHDの子に対応していますか？',
                  a: 'すららはADHDや学習障害（LD）の子どもを正式にサポート対象として掲げており、学習支援員の資格を持つスタッフが在籍しています。AIが学習ペースを分析し、つまずきを早期に発見するシステムも備えています。',
                },
                {
                  q: '家庭教師と通信教材、どちらがADHDの子に向いていますか？',
                  a: 'どちらにも利点があります。家庭教師（銀河など）は1対1でその子に合わせた声かけができるため、集中しやすい子が多いです。通信教材（すらら）は自分のペースで進められ、人目を気にしないメリットがあります。お子さんの特性や好みに合わせて選ぶとよいでしょう。',
                },
                {
                  q: '発達障害の診断がなくても使えますか？',
                  a: 'はい、診断書がなくても利用できます。すらら・クラスジャパン・家庭教師の銀河はいずれも診断の有無にかかわらず受け入れています。お子さんの「勉強がつらい」「集中できない」という状況に合わせてサービスを選んでください。',
                },
              ].map((item, i) => (
                <details
                  key={i}
                  className="border border-gray-200 rounded-lg overflow-hidden group"
                >
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer bg-white hover:bg-gray-50 font-bold text-gray-800 text-sm">
                    <span className="flex items-start gap-2">
                      <span className="text-purple-600 flex-shrink-0">Q.</span>
                      {item.q}
                    </span>
                    <span className="text-gray-400 flex-shrink-0 ml-2 text-lg leading-none">
                      ＋
                    </span>
                  </summary>
                  <div className="px-5 py-4 bg-purple-50 border-t border-gray-200">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <span className="font-bold text-purple-700">A. </span>
                      {item.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* 関連記事 */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
              関連記事
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  href: '/surara-review',
                  title: 'すらら 詳細レビュー',
                  desc: '機能・料金・口コミを徹底解説。ADHDの子どもへの対応も詳しく紹介。',
                },
                {
                  href: '/attendance-system',
                  title: '不登校でも出席扱いになる制度',
                  desc: '文部科学省の通知に基づく出席扱い制度を分かりやすく解説。',
                },
                {
                  href: '/high-school-exam',
                  title: '不登校でも高校受験できる？',
                  desc: '通信制・定時制高校の仕組みと受験対策を紹介。',
                },
                {
                  href: '/ranking',
                  title: 'おすすめランキング',
                  desc: '不登校の子向けオンライン学習サービスのランキングを見る。',
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-purple-300 transition-all"
                >
                  <p className="font-bold text-gray-800 text-sm mb-1">{item.title}</p>
                  <p className="text-gray-500 text-xs">{item.desc}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* 末尾CTA */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white text-center">
            <p className="text-xs text-indigo-200 mb-2">まずは情報収集から</p>
            <h2 className="text-xl font-bold mb-3">
              お子さんに合うサービスを<br />無料で試してみる
            </h2>
            <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
              ADHDや発達特性のある子への対応実績があるサービスを<br className="hidden sm:inline" />
              無料体験・資料請求で確認できます。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={suraraTrialUrl}
                target="_blank"
                rel="nofollow noopener sponsored"
                data-service="surara"
                data-cta-type="trial"
                data-position="article-end"
                className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold py-3 px-6 rounded-lg text-sm transition-colors"
              >
                すらら公式サイトで詳細を確認する
              </a>
              <a
                href={gingaContactUrl}
                target="_blank"
                rel="nofollow noopener sponsored"
                data-service="ginga"
                data-cta-type="contact"
                data-position="article-end"
                className="bg-indigo-500 hover:bg-indigo-400 text-white font-bold py-3 px-6 rounded-lg text-sm transition-colors border border-indigo-300"
              >
                銀河の無料相談を申し込む
              </a>
            </div>
            <p className="text-xs text-indigo-300 mt-4">※ 広告を含みます</p>
            <div className="mt-4">
              <Link
                href="/ranking"
                className="text-indigo-200 hover:text-white text-sm underline"
              >
                ← おすすめランキングに戻る
              </Link>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
