import { services } from '@/data/services'
import { siteConfig } from '@/data/site'
import { getAffiliateUrl, getCtaLabelByContext } from '@/lib/affiliateLinks'

const troubles = [
  {
    emoji: '📋',
    title: '出席扱いで学ばせたい',
    sub: '学校を休みながら出席として認めてほしい',
    href: '#service-class-japan',
  },
  {
    emoji: '📚',
    title: '勉強の遅れを取り戻したい',
    sub: '基礎から学び直したい・どこでつまずいているか知りたい',
    href: '#service-surara',
  },
  {
    emoji: '🎓',
    title: '高校受験に備えたい',
    sub: '不登校でも高校進学を本格的に目指したい',
    href: '#service-ginga',
  },
  {
    emoji: '🧩',
    title: '発達特性があっても続けたい',
    sub: 'ADHD・LD等、お子さんのペースに合わせて学ばせたい',
    href: '#service-surara',
  },
]

export function HeroSection() {
  return (
    <>
      {/* ============================================================
          ファーストビュー
      ============================================================ */}
      <section className="bg-gradient-to-b from-emerald-50 via-white to-white pt-10 pb-8 px-4">
        <div className="max-w-3xl mx-auto">
          {/* ターゲットバッジ */}
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
            <span aria-hidden="true">👨‍👩‍👧</span>
            <span>不登校・登校しぶりの子を持つ保護者の方へ</span>
          </div>

          {/* h1 */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            不登校でも、
            <br />
            <span className="text-emerald-600">勉強の遅れは取り戻せる。</span>
          </h1>

          {/* サブコピー */}
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-2">
            お子さんに合う学び方を、<strong>無料体験</strong>から見つけましょう。
          </p>
          <p className="text-sm text-gray-500 mb-8 leading-relaxed">
            すらら・クラスジャパン小中学園・家庭教師の銀河を
            <br className="hidden sm:block" />
            出席扱い・発達特性・高校受験の観点から比較・紹介しています。
          </p>

          {/* ヒーロー画像 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1623076189461-f7706b741c04?w=1200&auto=format&fit=crop&q=80"
            alt="自宅でオンライン学習に取り組む子ども"
            width={1200}
            height={600}
            className="w-full h-48 sm:h-64 object-cover rounded-2xl mb-8 shadow-md"
            loading="eager"
          />

          {/* 悩み別ナビカード */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">お子さんの状況から選ぶ</p>
            <div className="flex flex-col gap-3">
              {troubles.map((t) => (
                <a
                  key={t.title}
                  href={t.href}
                  className="flex items-center justify-between bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-emerald-400 hover:bg-emerald-50 transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" aria-hidden="true">
                      {t.emoji}
                    </span>
                    <div>
                      <p className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-emerald-700">
                        {t.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{t.sub}</p>
                    </div>
                  </div>
                  <span className="text-gray-400 group-hover:text-emerald-600 text-lg font-bold shrink-0 ml-2">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* 信頼性シグナル */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
            <span>🔄 {siteConfig.lastConfirmedAt}確認済み</span>
            <span className="hidden sm:inline">|</span>
            <span>📊 3サービスを徹底比較</span>
            <span className="hidden sm:inline">|</span>
            <span>🆓 全サービス無料体験あり</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          ファーストビュー直下 CTA（1）
          悩み別カードの直後に、サービスへの入口を明示
      ============================================================ */}
      <section className="bg-white border-y border-gray-100 py-5 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-xs font-semibold text-gray-500 mb-3">
            3サービスすべてに無料体験・相談があります
          </p>

          {/* サービス別クイックリンク */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {services.map((service) => {
              const url = getAffiliateUrl(service.id, 'trial')
              const label = getCtaLabelByContext('trial', service.shortName, 'hero')
              return (
                <a
                  key={service.id}
                  href={url}
                  rel="nofollow noopener sponsored"
                  target="_blank"
                  data-service={service.id}
                  data-cta-type="trial"
                  data-position="hero"
                  className={`flex flex-col items-center gap-1.5 border-2 rounded-xl py-3 px-2 text-center transition-all hover:shadow-sm active:scale-95 ${service.borderColor} ${service.bgColor}`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center font-bold text-xs ${service.themeColor}`}
                  >
                    {service.logoText.slice(0, 2)}
                  </div>
                  <span className={`text-xs font-bold leading-tight ${service.themeColor}`}>
                    {service.shortName}
                  </span>
                  <span className="text-xs text-gray-600 leading-tight">{label}</span>
                </a>
              )
            })}
          </div>

          {/* ランキング・比較へのアンカーリンク */}
          <div className="flex gap-2">
            <a
              href="#ranking"
              className="flex-1 text-center border border-gray-200 rounded-xl py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors"
            >
              ランキングを見る ↓
            </a>
            <a
              href="#comparison"
              className="flex-1 text-center border border-gray-200 rounded-xl py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors"
            >
              比較表を見る ↓
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
