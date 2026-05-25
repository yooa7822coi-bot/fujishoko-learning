import { CtaButton } from '@/components/ui/CtaButton'
import { ClassJapanBanner } from '@/components/ui/ClassJapanBanner'
import { Badge } from '@/components/ui/Badge'
import { ScoreBar } from '@/components/ui/ScoreBar'
import { ScoreCircle } from '@/components/ui/ScoreCircle'
import type { Service } from '@/types/service'
import { SCORE_LABELS } from '@/types/service'

interface RankingCardProps {
  service: Service
  rank: number
}

type RankStyle = {
  bg: string
  border: string
  badgeBg: string
  badgeText: string
  medal: string
  rankText: string
}

const rankStyles: Record<number, RankStyle> = {
  1: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-400',
    badgeBg: 'bg-yellow-400',
    badgeText: 'text-yellow-900',
    medal: '🥇',
    rankText: '第1位',
  },
  2: {
    bg: 'bg-gray-50',
    border: 'border-gray-300',
    badgeBg: 'bg-gray-400',
    badgeText: 'text-white',
    medal: '🥈',
    rankText: '第2位',
  },
  3: {
    bg: 'bg-amber-50',
    border: 'border-amber-600',
    badgeBg: 'bg-amber-600',
    badgeText: 'text-white',
    medal: '🥉',
    rankText: '第3位',
  },
}

const scoreKeys = Object.keys(SCORE_LABELS) as Array<keyof typeof SCORE_LABELS>

export function RankingCard({ service, rank }: RankingCardProps) {
  const style = rankStyles[rank] ?? rankStyles[3]
  const mainScores = scoreKeys.filter((k) => k !== 'overall')

  return (
    <article id={`rank-${rank}`} className={`border-2 rounded-2xl overflow-hidden shadow-lg ${style.border}`}>
      {/* ランクヘッダー */}
      <div className={`${style.bg} px-5 py-4 border-b border-gray-200`}>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">{style.medal}</span>
            <div>
              <span className={`inline-block text-sm font-bold px-3 py-1 rounded-full ${style.badgeBg} ${style.badgeText}`}>
                {style.rankText}
              </span>
              <p className="text-xs text-gray-500 mt-1">{service.rankLabel}</p>
            </div>
          </div>
          {/* 総合スコア */}
          <ScoreCircle score={service.scores.overall} label="総合スコア" size="md" />
        </div>
      </div>

      <div className="bg-white p-5">
        {/* サービス名・タグライン */}
        <div className="flex items-start gap-3 mb-4">
          <div
            className={`shrink-0 w-14 h-14 rounded-xl ${service.bgColor} flex items-center justify-center font-bold text-sm ${service.themeColor} shadow-sm`}
          >
            {service.logoText.slice(0, 2)}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">{service.name}</h2>
            <p className="text-sm text-gray-500 mt-0.5">{service.tagline}</p>
          </div>
        </div>

        {/* バッジ */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {service.badges.map((b) => (
            <Badge key={b} label={b} variant="primary" />
          ))}
        </div>

        {/* 10項目評価スコア */}
        <div className="bg-gray-50 rounded-xl p-4 mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">編集部 評価スコア（10項目）</h3>
            <span className="text-xs text-gray-400 italic">※編集部による評価</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6">
            {mainScores.map((key) => (
              <ScoreBar
                key={key}
                label={SCORE_LABELS[key]}
                score={service.scores[key]}
              />
            ))}
          </div>
        </div>

        {/* 2カラム：おすすめポイント / デメリット */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          {/* おすすめポイント */}
          <div className="bg-emerald-50 rounded-xl p-4">
            <h3 className="text-sm font-bold text-emerald-700 mb-2">✅ おすすめポイント</h3>
            <ul className="flex flex-col gap-2">
              {service.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="text-emerald-500 shrink-0 mt-0.5 font-bold">{i + 1}.</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* デメリット・注意点 */}
          <div className="bg-amber-50 rounded-xl p-4">
            <h3 className="text-sm font-bold text-amber-700 mb-2">⚠️ デメリット・注意点</h3>
            <ul className="flex flex-col gap-2">
              {service.weaknesses.map((w, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="text-amber-500 shrink-0 mt-0.5">!</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 向いていない方 */}
        <div className="bg-red-50 rounded-lg p-3 mb-5">
          <p className="text-xs font-bold text-red-600 mb-1">✗ こんな方には向いていない可能性があります</p>
          <ul className="flex flex-col gap-0.5">
            {service.notSuitableFor.map((n, i) => (
              <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                <span className="text-red-400 shrink-0">×</span>{n}
              </li>
            ))}
          </ul>
        </div>

        {/* 料金情報 */}
        <div className="bg-gray-50 rounded-xl p-4 mb-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">月額料金</p>
            <p className="text-sm font-bold text-gray-900">{service.pricing.monthly}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">入会金</p>
            <p className="text-sm font-bold text-gray-900">{service.pricing.enrollment}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">対象学年</p>
            <p className="text-sm font-bold text-gray-900">{service.targetGrades}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">無料体験</p>
            <p className="text-sm font-bold text-emerald-600">{service.pricing.trialLabel}</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mb-4">
          ※ {service.pricing.note}（{service.pricing.confirmedAt}確認）
        </p>

        {/* CTA */}
        <div className="flex flex-col gap-2">
          <CtaButton
            serviceId={service.id}
            serviceName={service.shortName}
            type="trial"
            ctaColor={service.ctaColor}
            ctaHoverColor={service.ctaHoverColor}
          />
          <CtaButton
            serviceId={service.id}
            serviceName={service.shortName}
            type="document"
            ctaColor={service.ctaColor}
            ctaHoverColor={service.ctaHoverColor}
            variant="secondary"
            className={`${service.themeColor} border-current`}
          />
        </div>

        {/* クラスジャパン バナー広告 */}
        {service.id === 'class-japan' && (
          <ClassJapanBanner type="horizontal" className="mt-3" />
        )}

        {/* 公式リンク */}
        <p className="text-center mt-3">
          <a
            href={service.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-gray-600 underline"
          >
            {service.name}の公式サイトを確認する ↗
          </a>
        </p>
      </div>
    </article>
  )
}
