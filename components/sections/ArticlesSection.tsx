import { articles } from '@/data/articles'
import { SectionHeader } from '@/components/ui/SectionHeader'

const categoryColors: Record<string, string> = {
  'サービスレビュー': 'bg-emerald-100 text-emerald-700',
  '制度解説': 'bg-blue-100 text-blue-700',
  '進路・受験': 'bg-purple-100 text-purple-700',
  '発達特性': 'bg-amber-100 text-amber-700',
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

export function ArticlesSection() {
  return (
    <section id="articles" className="bg-white py-14 px-4">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="関連記事"
          title="最新記事・詳細レビュー一覧"
          subtitle="各サービスの詳細レビューや不登校に関する制度・進路情報をまとめています。"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {articles.map((article) => (
            <a
              key={article.slug}
              href={`/${article.slug}`}
              className="group block bg-white border border-gray-200 rounded-xl p-4 hover:border-emerald-300 hover:shadow-md transition-all"
            >
              {/* カテゴリバッジ */}
              <span
                className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2 ${categoryColors[article.category] ?? 'bg-gray-100 text-gray-600'}`}
              >
                {article.category}
              </span>

              {/* タイトル */}
              <h3 className="font-bold text-gray-900 text-sm leading-snug group-hover:text-emerald-700 transition-colors mb-2 line-clamp-2">
                {article.title}
              </h3>

              {/* 説明 */}
              <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">
                {article.description}
              </p>

              {/* タグ・更新日 */}
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {article.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
                <time dateTime={article.updatedAt} className="text-xs text-gray-400 shrink-0">
                  {formatDate(article.updatedAt)}
                </time>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
