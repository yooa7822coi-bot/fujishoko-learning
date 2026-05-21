import Link from 'next/link'

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* アフィリエイト開示バー */}
      <div className="bg-emerald-700 text-center py-1.5 px-4 text-xs text-emerald-100">
        本サイトはアフィリエイト広告を含みます
      </div>

      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* ロゴ・サイト名 */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center justify-center w-9 h-9 bg-emerald-600 text-white rounded-lg text-sm font-bold shadow-sm">
            学
          </span>
          <span className="font-bold text-gray-900 text-sm leading-tight hidden sm:block">
            不登校の子におすすめ
            <br />
            <span className="text-emerald-600">オンライン学習比較</span>
          </span>
          <span className="font-bold text-gray-900 text-sm sm:hidden">
            不登校オンライン学習比較
          </span>
        </Link>

        {/* PCナビ */}
        <nav aria-label="メインナビゲーション" className="hidden md:flex items-center gap-5 text-sm text-gray-600">
          <Link href="/ranking" className="hover:text-emerald-600 transition-colors">
            ランキング
          </Link>
          <Link href="/comparison" className="hover:text-emerald-600 transition-colors">
            比較表
          </Link>
          <a href="#select-guide" className="hover:text-emerald-600 transition-colors">
            選び方
          </a>
          <a href="#faq" className="hover:text-emerald-600 transition-colors">
            FAQ
          </a>
        </nav>

        {/* スマホ用CTAボタン */}
        <Link
          href="/ranking"
          className="md:hidden bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-lg hover:bg-emerald-700 transition-colors shrink-0"
        >
          ランキングを見る
        </Link>
      </div>
    </header>
  )
}
