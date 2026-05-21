interface SectionHeaderProps {
  badge?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeader({ badge, title, subtitle, align = 'left' }: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left'

  return (
    <div className={`mb-8 ${alignClass}`}>
      {badge && (
        <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-medium px-3 py-1.5 rounded-full mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">{title}</h2>
      {subtitle && <p className="mt-2 text-sm sm:text-base text-gray-500 leading-relaxed">{subtitle}</p>}
    </div>
  )
}
