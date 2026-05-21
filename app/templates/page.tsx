import type { Metadata } from 'next'
import Link from 'next/link'
import { articleTemplates } from '@/data/article-templates'
import { categories } from '@/data/categories'
import { siteConfig } from '@/data/site'
import type { ArticleTemplate } from '@/types/article-template'

// ============================================================
// メタデータ（noindex — 内部ガイドページ）
// ============================================================
export const metadata: Metadata = {
  title: '記事テンプレート・カテゴリ一覧 | ライター向けガイド',
  description: '記事を追加・編集する際に使用するテンプレート一覧と使い分けガイド。SEO意図・見出し構成・CTA配置・注意事項をまとめています。',
  robots: { index: false, follow: false },
}

// ============================================================
// 検索意図のラベル
// ============================================================
const intentLabels: Record<string, { label: string; color: string }> = {
  informational: { label: '情報収集', color: 'bg-blue-100 text-blue-700' },
  commercial:    { label: '購買検討', color: 'bg-amber-100 text-amber-700' },
  transactional: { label: '購買意図', color: 'bg-red-100 text-red-700' },
  navigational:  { label: '指名検索', color: 'bg-purple-100 text-purple-700' },
}

// ============================================================
// テンプレートのアイコン
// ============================================================
const templateIcons: Record<string, string> = {
  ranking:    '🏆',
  comparison: '⚖️',
  review:     '📝',
  reputation: '💬',
  solution:   '💡',
  guide:      '🗺️',
  faq:        '❓',
  trend:      '🎁',
}

// ============================================================
// テンプレートカード
// ============================================================
function TemplateCard({ tpl }: { tpl: ArticleTemplate }) {
  const intent = intentLabels[tpl.searchIntent] ?? { label: tpl.searchIntent, color: 'bg-gray-100 text-gray-700' }
  const icon = templateIcons[tpl.type] ?? '📄'

  return (
    <section
      id={`tpl-${tpl.type}`}
      className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
    >
      {/* カードヘッダー */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-start gap-3">
        <span className="text-2xl">{icon}</span>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h2 className="text-lg font-bold text-gray-900">{tpl.name}</h2>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${intent.color}`}>
              {intent.label}
            </span>
          </div>
          <p className="text-sm text-gray-600">{tpl.description}</p>
        </div>
      </div>

      <div className="px-6 py-5 space-y-5">
        {/* 基本情報 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="font-semibold text-gray-700 mb-1">対象読者</dt>
            <dd className="text-gray-600">{tpl.targetAudience}</dd>
          </div>
          <div>
            <dt className="font-semibold text-gray-700 mb-1">目標文字数</dt>
            <dd className="text-gray-600">{tpl.targetWordCount.min.toLocaleString()}〜{tpl.targetWordCount.max.toLocaleString()}文字</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-semibold text-gray-700 mb-1">タイトルパターン</dt>
            <dd className="font-mono text-xs bg-gray-100 rounded px-3 py-2 text-gray-800 break-all">
              {tpl.titlePattern}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-semibold text-gray-700 mb-1">メタディスクリプションパターン</dt>
            <dd className="font-mono text-xs bg-gray-100 rounded px-3 py-2 text-gray-800 break-all">
              {tpl.descriptionPattern}
            </dd>
          </div>
        </div>

        {/* ターゲットキーワード */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">狙うキーワード例</h3>
          <div className="flex flex-wrap gap-2">
            {tpl.targetKeywords.map((kw) => (
              <span key={kw} className="text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded px-2 py-0.5">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* 見出し構成 */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">見出し構成</h3>
          <div className="space-y-1.5">
            {/* 導入文 */}
            <div className="flex items-start gap-2 text-sm">
              <span className="flex-shrink-0 w-8 h-5 flex items-center justify-center text-xs bg-gray-200 text-gray-600 rounded font-mono">
                intro
              </span>
              <span className="text-gray-700">{tpl.intro.content.substring(0, 60)}…</span>
            </div>
            {/* 結論 */}
            <div className="flex items-start gap-2 text-sm">
              <span className="flex-shrink-0 w-8 h-5 flex items-center justify-center text-xs bg-green-100 text-green-700 rounded font-mono">
                {tpl.conclusion.position === 'after-intro' ? '結論' : tpl.conclusion.position === 'top' ? '先結' : '末結'}
              </span>
              <span className="text-gray-700">{tpl.conclusion.content.substring(0, 60)}…</span>
            </div>
            {/* セクション */}
            {tpl.sections.map((sec) => (
              <div key={sec.id} className="flex items-start gap-2 text-sm">
                <span className={`flex-shrink-0 w-8 h-5 flex items-center justify-center text-xs rounded font-mono
                  ${sec.level === 'h2'
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-gray-100 text-gray-600'}`}
                >
                  {sec.level}
                </span>
                <span className={`${sec.required ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>
                  {sec.heading}
                  {!sec.required && <span className="ml-1 text-xs text-gray-400">（任意）</span>}
                  {sec.includes?.cta && <span className="ml-1 text-xs text-orange-500">CTA</span>}
                  {sec.includes?.table && <span className="ml-1 text-xs text-teal-600">表</span>}
                  {sec.includes?.faq && <span className="ml-1 text-xs text-purple-600">FAQ</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA 配置 */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">CTA 配置</h3>
          <div className="space-y-1">
            {tpl.ctaPlacements.map((cta, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                <span className={`px-1.5 py-0.5 rounded font-semibold
                  ${cta.position === 'top' ? 'bg-green-100 text-green-700' :
                    cta.position === 'middle' ? 'bg-amber-100 text-amber-700' :
                    'bg-blue-100 text-blue-700'}`}
                >
                  {cta.position}
                </span>
                <span>{cta.label}</span>
                <span className="text-gray-400">（after: {cta.after}）</span>
              </div>
            ))}
          </div>
        </div>

        {/* オプション */}
        <div className="flex flex-wrap gap-3 text-xs">
          <span className={`px-2 py-1 rounded ${tpl.hasComparisonTable ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'bg-gray-50 text-gray-400 border border-gray-200 line-through'}`}>
            比較表あり
          </span>
          <span className={`px-2 py-1 rounded ${tpl.hasFaq ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'bg-gray-50 text-gray-400 border border-gray-200 line-through'}`}>
            FAQあり
          </span>
          <span className={`px-2 py-1 rounded ${tpl.hasRelatedArticles ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-gray-50 text-gray-400 border border-gray-200 line-through'}`}>
            関連記事あり
          </span>
          <span className={`px-2 py-1 rounded ${tpl.hasUserReviews ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-gray-50 text-gray-400 border border-gray-200 line-through'}`}>
            ユーザー口コミあり
          </span>
        </div>

        {/* 注意事項 */}
        <details className="group">
          <summary className="cursor-pointer text-sm font-semibold text-red-700 flex items-center gap-1 select-none">
            <span>⚠️ 注意事項（景表法・YMYL）</span>
            <svg className="w-4 h-4 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <ul className="mt-2 space-y-1 pl-4">
            {tpl.cautions.map((c, i) => (
              <li key={i} className="text-xs text-red-800 leading-relaxed list-disc">
                {c}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}

// ============================================================
// 記事追加ガイドセクション
// ============================================================
function HowToAddArticle() {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
      <div className="bg-indigo-50 border-b border-indigo-200 px-6 py-4">
        <h2 className="text-lg font-bold text-indigo-900">📋 記事を追加する方法</h2>
        <p className="text-sm text-indigo-700 mt-1">
          新しい記事を追加する際の手順と、各ファイルの役割を説明します。
        </p>
      </div>

      <div className="px-6 py-6 space-y-8">
        {/* ステップ1 */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold mr-2">1</span>
            カテゴリとテンプレートを決める
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            記事のキーワードとターゲット読者から適切なカテゴリ・テンプレートを選びます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-200 px-3 py-2 text-left font-semibold text-gray-700">キーワードパターン</th>
                  <th className="border border-gray-200 px-3 py-2 text-left font-semibold text-gray-700">カテゴリ</th>
                  <th className="border border-gray-200 px-3 py-2 text-left font-semibold text-gray-700">テンプレート</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['○○ おすすめ / ランキング', 'ranking', 'ranking'],
                  ['○○ vs △△ / 比較', 'comparison', 'comparison'],
                  ['サービス名 口コミ / 評判', 'brand-review', 'review'],
                  ['サービス名 料金 / 費用', 'pricing', 'comparison'],
                  ['不登校 どうする / 対策', 'solution', 'solution'],
                  ['不登校 選び方 / どれがいい', 'guide', 'guide'],
                  ['不登校 よくある質問', 'faq', 'faq'],
                  ['キャンペーン / 無料体験', 'campaign', 'trend'],
                ].map(([kw, cat, tpl]) => (
                  <tr key={kw} className="hover:bg-gray-50">
                    <td className="border border-gray-200 px-3 py-2 text-gray-700">{kw}</td>
                    <td className="border border-gray-200 px-3 py-2">
                      <code className="bg-blue-50 text-blue-700 px-1 rounded text-xs">{cat}</code>
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      <code className="bg-green-50 text-green-700 px-1 rounded text-xs">{tpl}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ステップ2 */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold mr-2">2</span>
            <code className="font-mono">data/articles.ts</code> にエントリを追加
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            <code className="bg-gray-100 px-1 rounded">articles</code> 配列にオブジェクトを追加します。
            <code className="bg-gray-100 px-1 rounded">categorySlug</code> と <code className="bg-gray-100 px-1 rounded">templateType</code> を必ず設定してください。
          </p>
          <pre className="bg-gray-900 text-gray-100 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
{`// data/articles.ts に追加
{
  slug: 'my-new-article',          // URL: /my-new-article
  title: '記事タイトル',
  description: 'メタディスクリプション（120〜160文字）',
  publishedAt: '2025-06-01',
  updatedAt: '2025-06-01',
  category: 'カテゴリ表示名',       // 旧フィールド（後方互換）
  categorySlug: 'guide',           // ← カテゴリスラッグ
  templateType: 'guide',           // ← テンプレート種別
  tags: ['不登校', 'タグ2', 'タグ3'],
  readingTimeMin: 8,               // 任意：推定読了時間（分）
}`}
          </pre>
        </div>

        {/* ステップ3 */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold mr-2">3</span>
            ページファイルを作成
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            記事の種類によって2つの方法があります：
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 text-sm mb-2">① サービスレビュー（詳細データあり）</h4>
              <p className="text-xs text-blue-700 mb-2">
                すらら・クラスジャパン・銀河などの詳細レビューページ。
                <code className="bg-blue-100 rounded px-1">data/reviews.ts</code> にデータを追加し、
                <code className="bg-blue-100 rounded px-1">app/[slug]/page.tsx</code> の
                <code className="bg-blue-100 rounded px-1">generateStaticParams</code> が自動検出します。
              </p>
              <pre className="bg-blue-900 text-blue-100 rounded p-2 text-xs overflow-x-auto">
{`// data/reviews.ts に追加
export const reviews: ServiceReview[] = [
  {
    serviceId: 'surara',
    slug: 'surara-review',
    // ...
  },
  // 新サービスを追加 ↓
  {
    serviceId: 'new-service',
    slug: 'new-service-review',
    // ...
  },
]`}
              </pre>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <h4 className="font-semibold text-green-800 text-sm mb-2">② 汎用記事ページ</h4>
              <p className="text-xs text-green-700 mb-2">
                ランキング・比較・ガイド・FAQ等の記事。
                対応するディレクトリとファイルを作成します。
              </p>
              <pre className="bg-green-900 text-green-100 rounded p-2 text-xs overflow-x-auto">
{`// ファイル構成例
app/
  ranking/
    page.tsx     ← 既存
  comparison/
    page.tsx     ← 既存
  adhd-guide/
    page.tsx     ← 新規作成
  high-school-exam/
    page.tsx     ← 新規作成`}
              </pre>
            </div>
          </div>
        </div>

        {/* ステップ4 */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold mr-2">4</span>
            サイトマップに追加（静的ページの場合）
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            動的ルート（<code className="bg-gray-100 px-1 rounded">app/[slug]/page.tsx</code>）は自動でサイトマップに含まれます。
            新しいディレクトリで作成した静的ページは <code className="bg-gray-100 px-1 rounded">app/sitemap.ts</code> に手動で追加します。
          </p>
          <pre className="bg-gray-900 text-gray-100 rounded-xl p-4 text-xs overflow-x-auto">
{`// app/sitemap.ts に追加
{
  url: \`\${base}/adhd-guide\`,
  lastModified: new Date('2025-06-01'),
  changeFrequency: 'monthly',
  priority: 0.7,
},`}
          </pre>
        </div>

        {/* チェックリスト */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <h3 className="font-bold text-amber-800 mb-3">✅ 公開前チェックリスト</h3>
          <ul className="space-y-1.5 text-sm text-amber-900">
            {[
              'タイトルは{year}・{service}等のプレースホルダーを実値に置換済みか',
              'metaTitle は32〜60文字、metaDescription は120〜160文字か',
              '料金情報に「○○年○月時点」の更新日が記載されているか',
              '「No.1」「最安値」等の最上位表現に根拠が添えられているか',
              '口コミ・体験談は実在の情報か。架空の場合は仮データと明示されているか',
              'CTAのアフィリエイトリンクに rel="nofollow noopener sponsored" が付いているか',
              '画像にaltテキストが設定されているか',
              'FAQPage構造化データが付与されているか（FAQあり記事のみ）',
              'BreadcrumbList構造化データが付与されているか',
              'npm run build でTypeScriptエラーがないか',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-0.5">☐</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// ============================================================
// メインページ
// ============================================================
export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors">
            {siteConfig.name}
          </Link>
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-semibold">
            内部ガイド（noindex）
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10">
        {/* ページタイトル */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            記事テンプレート・カテゴリ一覧
          </h1>
          <p className="text-gray-600">
            記事を追加・編集する際のガイドです。テンプレートを使うことで、SEOに強く・読者にわかりやすい記事を効率よく作成できます。
          </p>
        </div>

        {/* 目次 */}
        <nav className="bg-white border border-gray-200 rounded-xl p-5 mb-8">
          <h2 className="text-sm font-bold text-gray-700 mb-3">目次</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2">📄 テンプレート一覧</p>
              <ul className="space-y-1">
                {articleTemplates.map((tpl) => (
                  <li key={tpl.type}>
                    <a
                      href={`#tpl-${tpl.type}`}
                      className="text-sm text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <span>{templateIcons[tpl.type]}</span>
                      <span>{tpl.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2">📋 ガイド</p>
              <ul className="space-y-1">
                <li>
                  <a href="#how-to-add" className="text-sm text-blue-600 hover:underline">
                    記事を追加する方法
                  </a>
                </li>
                <li>
                  <a href="#categories" className="text-sm text-blue-600 hover:underline">
                    カテゴリ一覧
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* テンプレート一覧 */}
        <div className="space-y-6 mb-12">
          {articleTemplates.map((tpl) => (
            <TemplateCard key={tpl.type} tpl={tpl} />
          ))}
        </div>

        {/* 記事追加ガイド */}
        <div id="how-to-add" className="mb-12">
          <HowToAddArticle />
        </div>

        {/* カテゴリ一覧 */}
        <section id="categories" className="bg-white border border-gray-200 rounded-2xl overflow-hidden mb-12">
          <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
            <h2 className="text-lg font-bold text-gray-900">🗂️ カテゴリ一覧</h2>
            <p className="text-sm text-gray-600 mt-1">
              各カテゴリのスラッグ・SEO意図・優先度の一覧です。
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="border-b border-gray-200 px-4 py-2 font-semibold text-gray-700">カテゴリ</th>
                  <th className="border-b border-gray-200 px-4 py-2 font-semibold text-gray-700">スラッグ</th>
                  <th className="border-b border-gray-200 px-4 py-2 font-semibold text-gray-700">検索意図</th>
                  <th className="border-b border-gray-200 px-4 py-2 font-semibold text-gray-700">優先度</th>
                  <th className="border-b border-gray-200 px-4 py-2 font-semibold text-gray-700">主テンプレ</th>
                  <th className="border-b border-gray-200 px-4 py-2 font-semibold text-gray-700">カテゴリページ</th>
                </tr>
              </thead>
              <tbody>
                {[...categories]
                  .sort((a, b) => b.priority - a.priority)
                  .map((cat) => {
                    const intent = intentLabels[cat.searchIntent] ?? { label: cat.searchIntent, color: 'bg-gray-100 text-gray-700' }
                    return (
                      <tr key={cat.slug} className="hover:bg-gray-50 border-b border-gray-100">
                        <td className="px-4 py-2.5">
                          <span className="mr-1.5">{cat.icon}</span>
                          <span className="font-medium text-gray-800">{cat.name}</span>
                        </td>
                        <td className="px-4 py-2.5">
                          <code className="bg-gray-100 text-gray-700 text-xs px-1.5 py-0.5 rounded">{cat.slug}</code>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${intent.color}`}>
                            {intent.label}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-gray-700">
                          <div className="flex items-center gap-1">
                            <div
                              className="h-2 rounded-full bg-indigo-400"
                              style={{ width: `${cat.priority * 6}px` }}
                            />
                            <span className="text-xs">{cat.priority}</span>
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <code className="bg-green-50 text-green-700 text-xs px-1.5 py-0.5 rounded">
                            {cat.primaryTemplate}
                          </code>
                        </td>
                        <td className="px-4 py-2.5">
                          <Link
                            href={`/category/${cat.slug}`}
                            className="text-xs text-blue-600 hover:underline"
                            target="_blank"
                          >
                            /category/{cat.slug} →
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-4 text-center text-xs text-gray-400">
          このページは検索エンジンにインデックスされません（noindex）。サイト内部ガイドです。
        </div>
      </footer>
    </div>
  )
}
