interface ScoreBarProps {
  label: string
  score: number      // 1.0 〜 5.0
  maxScore?: number
  showNumber?: boolean
  size?: 'sm' | 'md'
}

function getColor(score: number, max: number) {
  const ratio = score / max
  if (ratio >= 0.8) return 'bg-emerald-500'
  if (ratio >= 0.6) return 'bg-emerald-400'
  if (ratio >= 0.4) return 'bg-amber-400'
  return 'bg-red-400'
}

export function ScoreBar({ label, score, maxScore = 5, showNumber = true, size = 'sm' }: ScoreBarProps) {
  const pct = Math.min((score / maxScore) * 100, 100)
  const color = getColor(score, maxScore)
  const barH = size === 'md' ? 'h-3' : 'h-2'

  return (
    <div className="flex items-center gap-2">
      <span className={`text-gray-600 shrink-0 ${size === 'md' ? 'text-sm w-24' : 'text-xs w-20'}`}>
        {label}
      </span>
      <div className={`flex-1 ${barH} bg-gray-200 rounded-full overflow-hidden`}>
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${pct}%` }}
          role="meter"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={maxScore}
          aria-label={`${label}: ${score}/${maxScore}`}
        />
      </div>
      {showNumber && (
        <span className={`font-bold text-gray-900 shrink-0 text-right ${size === 'md' ? 'text-sm w-8' : 'text-xs w-6'}`}>
          {score.toFixed(1)}
        </span>
      )}
    </div>
  )
}
