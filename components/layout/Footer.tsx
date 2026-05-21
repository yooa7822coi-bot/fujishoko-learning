import Link from 'next/link'
import { siteConfig } from '@/data/site'

// ─────────────────────────────────────────────────────────────
// ナビリンク定義（一元管理）
// 商品詳細は /products/[slug] と /[slug]-review の両方から辿れます
// ─────────────────────────────────────────────────────────────
const mainLinks = [
  { href: '/', label: 'トップページ' },
  { href: '/ranking', label: 'おすすめランキング' },
  { href: '/comparison', label: 'サービス比較表' },
  { href: '/articles', label: '記事一覧' },
]

const productLinks = [
  { href: '/products/surara', label: 'すらら 詳細・口コミ' },
  { href: '/products/class-japan', label: 'クラスジャパン 詳細・口コミ' },
  { href: '/products/ginga', label: '家庭教師の銀河 詳細・口コミ' },
]

const articleLinks = [
  { href: '/attendance-system', label: '出席扱い制度の解説' },
  { href: '/high-school-exam', label: '不登校と高校受験' },
  { href: '/adhd-learning', label: 'ADHD・発達特性と学習' },
]

const infoLinks = [
  { href: '/about', label: '運営者情報・編集方針' },
  { href: '/privacy', label: 'プライバシーポリシー' },
  { href: '/disclaimer', label: '免責事項' },
  { href: '/contact', label: 'お問い合わせ' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-5xl mx-auto px-4 py-12">

        {/* ── サイトマップナビ ── */}
        <nav
          aria-label="フッターサイトマップ"
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10"
        >
          {/* メインページ */}
          <div>
            <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
              メインページ
            </p>
            <ul className="flex flex-col gap-2">
              {mainLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 商品詳細 */}
          <div>
            <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
              商品詳細
            </p>
            <ul className="flex flex-col gap-2">
              {productLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 関連記事 */}
          <div>
            <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
              関連記事
            </p>
            <ul className="flex flex-col gap-2">
              {articleLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* サイト情報 */}
          <div>
            <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
              サイト情報
            </p>
            <ul className="flex flex-col gap-2">
              {infoLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <hr className="border-gray-700 mb-8" />

        {/* ── アフィリエイト開示 ── */}
        <div className="bg-gray-800 rounded-xl p-5 mb-6 text-sm leading-relaxed">
          <p className="text-gray-200 font-semibold mb-2">【広告・アフィリエイト開示】</p>
          <p>
            本サイトはアフィリエイト広告を含みます。掲載サービスへのお申し込みが発生した場合、
            運営者に報酬が支払われる場合があります。ただし、掲載サービスの選定・評価・順位は
            編集部が独自の基準で判断しており、広告報酬の有無が評価に影響しないよう努めています。
          </p>
        </div>

        {/* ── 免責事項 ── */}
        <div className="text-sm leading-relaxed mb-8 p-5 border border-gray-700 rounded-xl">
          <p className="text-gray-200 font-semibold mb-2">【免責事項】</p>
          <p>
            掲載している料金・サービス内容・キャンペーン情報は{siteConfig.lastConfirmedAt}
            時点のものです。サービスの内容は予告なく変更される場合があります。
            必ず各公式サイトで最新情報をご確認ください。
            本サイトは発達障害の診断・治療を行うものではありません。
            教育・医療に関わる判断は必ず専門家にご相談ください。
          </p>
        </div>

        {/* ── サブリンク ── */}
        <nav
          aria-label="サブナビゲーション"
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm mb-8"
        >
          {infoLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="hover:text-white transition-colors">
              {label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-gray-600 text-center">
          © {currentYear} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
