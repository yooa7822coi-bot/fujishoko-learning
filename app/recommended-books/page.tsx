/**
 * /recommended-books — 不登校・発達障害の子に読んでほしいおすすめ本
 *
 * 保護者向けに厳選した4冊を紹介。
 * Amazon アソシエイト（amzn.to 短縮リンク）を使用。
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { siteConfig } from '@/data/site'

// ── メタデータ ──────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: '不登校・発達障害の子に読んでほしいおすすめ本4選｜保護者向け厳選書籍',
  description:
    '不登校・登校しぶり・発達障害の子を持つ保護者に向けて、支援に役立つおすすめ書籍を4冊厳選。実体験に基づいた本から専門的なサポートガイドまで幅広く紹介します。',
  alternates: {
    canonical: `${siteConfig.url}/recommended-books`,
  },
  openGraph: {
    title: '不登校・発達障害の子に読んでほしいおすすめ本4選',
    description:
      '保護者向けに厳選した4冊。実体験記から専門書まで、子どもへの理解を深める一冊が見つかります。',
    url: `${siteConfig.url}/recommended-books`,
    type: 'article',
  },
}

// ── 書籍データ ─────────────────────────────────────────────────────────

const BOOKS = [
  {
    id: 1,
    title: '不登校は1日3分の働きかけで99%解決する',
    author: '森田 直樹',
    tag: '不登校サポート',
    tagColor: 'bg-emerald-100 text-emerald-700',
    description:
      '不登校専門コーチが実践するコーチング手法を親御さん向けにわかりやすく解説。毎日たった3分の「安心・自信・自由」を与える対話で、子どもが自ら動き出すためのヒントが詰まっています。2,000家族以上を支援してきた著者ならではの具体的なアドバイスが学べる一冊です。',
    link: 'https://amzn.to/4v0urbk',
    image: 'https://m.media-amazon.com/images/I/71qVNCPQq6L._SL1110_.jpg',
    pickup: true,
  },
  {
    id: 2,
    title: '発達障害の子の勉強・学校・心のケア〜当事者の私がいま伝えたいこと',
    author: '横道 誠',
    tag: '発達障害',
    tagColor: 'bg-blue-100 text-blue-700',
    description:
      '発達障害の当事者である著者が、自身の経験をもとに子どもへの関わり方を丁寧に解説。勉強のサポート方法から学校との付き合い方、心のケアまで幅広く網羅しています。「当事者だからこそわかる」視点が、親御さんの理解をより深いものにしてくれます。',
    link: 'https://amzn.to/4nOmljH',
    image: 'https://m.media-amazon.com/images/I/612NtUzHaeL._SL1500_.jpg',
    pickup: false,
  },
  {
    id: 3,
    title: 'モンテッソーリ教育は子を育てる、親を育てる お母さんの「敏感期」',
    author: '相良 敦子',
    tag: '教育・子育て',
    tagColor: 'bg-amber-100 text-amber-700',
    description:
      'モンテッソーリ教育の第一人者が、子どもの「敏感期」に合わせた関わり方をわかりやすく解説。不登校や登校しぶりの背景にある子どもの気持ちを理解し、自己肯定感と学びへの意欲を引き出すヒントが満載。子育て全般に長く役立つ名著です。',
    link: 'https://amzn.to/4duJ7th',
    image: 'https://m.media-amazon.com/images/I/81ybCC9Oa6L._SL1500_.jpg',
    pickup: false,
  },
  {
    id: 4,
    title: '学校に行かない君が教えてくれたこと 親子で不登校の鎧を脱ぐまで',
    author: '今 じんこ',
    tag: '体験記',
    tagColor: 'bg-rose-100 text-rose-700',
    description:
      '不登校の息子と向き合った母親の実体験記。「学校に行かせなければ」という固定観念（鎧）を脱いでいく過程で、親子関係が劇的に変わった体験を赤裸々に語ります。同じ悩みを抱える保護者に「あなただけじゃない」と伝えてくれる、温かい一冊です。',
    link: 'https://amzn.to/42QbxYH',
    image: 'https://m.media-amazon.com/images/I/71ApQnGJeeL._SL1500_.jpg',
    pickup: false,
  },
]

// ── 構造化データ ────────────────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '不登校・発達障害の子におすすめの本',
  description: '不登校・登校しぶりの子を持つ保護者向け厳選書籍リスト',
  url: `${siteConfig.url}/recommended-books`,
  numberOfItems: BOOKS.length,
  itemListElement: BOOKS.map((book, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Book',
      name: book.title,
      author: { '@type': 'Person', name: book.author },
      url: book.link,
      ...(book.image ? { image: book.image } : {}),
    },
  })),
}

// ── ページ ─────────────────────────────────────────────────────────────

export default function RecommendedBooksPage() {
  return (
    <>
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-10">

          {/* パンくずリスト */}
          <nav aria-label="パンくずリスト" className="text-sm text-gray-500 mb-6">
            <ol className="flex gap-1 items-center flex-wrap">
              <li><Link href="/" className="hover:text-emerald-600">トップ</Link></li>
              <li aria-hidden="true">›</li>
              <li className="text-gray-700">おすすめ書籍</li>
            </ol>
          </nav>

          {/* ヘッダー */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
              📚 保護者向け厳選書籍
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-3">
              不登校・発達障害の子に<br className="sm:hidden" />
              読んでほしいおすすめ本4選
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              「どう関わればいいのかわからない」「もっと理解したい」という保護者の方へ。
              不登校支援の現場や当事者の声から生まれた、実践的な4冊をご紹介します。
            </p>
          </div>

          {/* アフィリエイト開示 */}
          <div className="bg-gray-100 rounded-lg px-4 py-2.5 text-xs text-gray-500 mb-8">
            ※ 本ページはAmazonアソシエイトプログラムを利用しています。リンク経由でご購入いただくと、サイト運営の一助となります（お客様の購入金額は変わりません）。
          </div>

          {/* 書籍一覧 */}
          <section className="space-y-5 mb-12">
            {BOOKS.map((book, index) => (
              <article
                key={book.id}
                className={`bg-white rounded-xl overflow-hidden shadow-sm border ${
                  book.pickup ? 'border-emerald-300 ring-1 ring-emerald-200' : 'border-gray-200'
                }`}
              >
                {book.pickup && (
                  <div className="bg-emerald-600 text-white text-xs font-bold text-center py-1.5 tracking-wide">
                    ⭐ 編集部イチ推し
                  </div>
                )}

                <div className="flex gap-4 p-4 sm:p-5">
                  {/* 書影 */}
                  <div className="flex-shrink-0 w-20 sm:w-24">
                    {book.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={book.image}
                        alt={`${book.title} 表紙`}
                        width={96}
                        height={136}
                        className="w-full h-auto rounded shadow-md object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full aspect-[3/4] bg-emerald-50 border border-emerald-100 rounded shadow-sm flex flex-col items-center justify-center gap-1">
                        <span className="text-2xl">📚</span>
                        <span className="text-xs text-emerald-400 font-bold">本</span>
                      </div>
                    )}
                  </div>

                  {/* 書籍情報 */}
                  <div className="flex-1 min-w-0 flex flex-col">
                    {/* 番号 + タグ */}
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-bold text-gray-400">#{index + 1}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${book.tagColor}`}>
                        {book.tag}
                      </span>
                    </div>

                    {/* タイトル */}
                    <h2 className="text-sm sm:text-base font-bold text-gray-900 leading-snug mb-1">
                      {book.title}
                    </h2>
                    <p className="text-xs text-gray-500 mb-2">{book.author}（著）</p>

                    {/* 説明 */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3">
                      {book.description}
                    </p>

                    {/* Amazon リンク */}
                    <a
                      href={book.link}
                      target="_blank"
                      rel="nofollow noopener sponsored"
                      className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-gray-900 text-xs font-bold px-4 py-2 rounded-lg transition-colors mt-auto w-fit shadow-sm"
                    >
                      🛒 Amazonで見る →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* まとめ */}
          <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 mb-8">
            <h2 className="text-base font-bold text-gray-900 mb-3">
              📖 本を読んだ後は、オンライン学習の比較も
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              書籍で不登校への理解を深めたら、次のステップとして
              お子さんに合ったオンライン学習サービスを探してみましょう。
              出席扱い対応や発達特性対応のサービスを比較・紹介しています。
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link
                href="/ranking"
                className="flex-1 block text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors"
              >
                オンライン学習ランキングを見る →
              </Link>
              <Link
                href="/comparison"
                className="flex-1 block text-center border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold py-3 px-4 rounded-xl text-sm transition-colors"
              >
                サービスを比較する →
              </Link>
            </div>
          </section>

          {/* 関連リンク */}
          <div className="text-center text-sm text-gray-500">
            <Link href="/articles" className="text-emerald-600 hover:underline">
              ← 記事一覧へ戻る
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  )
}
