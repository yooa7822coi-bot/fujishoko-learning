interface ScoreCircleProps {
  score: number   // 1.0 〜 5.0
  maxScore?: number
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

const sizeMap = {
  sm: { outer: 'w-14 h-14', text: 'text-lg', sub: 'text-xs' },
  md: { outer: 'w-20 h-20', text: 'text-2xl', sub: 'text-xs' },
  lg: { outer: 'w-24 h-24', text: 'text-3xl', sub: 'text-sm' },
}

function getScoreColor(score: number): string {
  if (score >= 4.5) return 'text-emerald-600'
  if (score >= 4.0) return 'text-emerald-500'
  if (score >= 3.5) return 'text-amber-500'
  return 'text-gray-500'
}

function getScoreRing(score: number): string {
  if (score >= 4.5) return 'ring-emerald-400'
  if (score >= 4.0) return 'ring-emerald-300'
  if (score >= 3.5) return 'ring-amber-300'
  return 'ring-gray-300'
}

export function ScoreCircle({ score, maxScore = 5, size = 'md', label }: ScoreCircleProps) {
  const { outer, text, sub } = sizeMap[size]
  const colorClass = getScoreColor(score)
  const ringClass = getScoreRing(score)

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`${outer} rounded-full ring-4 ${ringClass} bg-white flex flex-col items-center justify-center shadow-sm`}
      >
        <span className={`${text} font-bold ${colorClass} leading-none`}>{score.toFixed(1)}</span>
        <span className={`${sub} text-gray-400 leading-none`}>/{maxScore}</span>
      </div>
      {label && <span className="text-xs text-gray-500 text-center leading-tight">{label}</span>}
    </div>
  )
}
