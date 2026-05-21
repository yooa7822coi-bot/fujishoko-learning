interface BadgeProps {
  label: string
  variant?: 'primary' | 'secondary' | 'warning' | 'info' | 'success'
  size?: 'sm' | 'md'
}

const variantClasses: Record<string, string> = {
  primary: 'bg-emerald-100 text-emerald-700',
  secondary: 'bg-gray-100 text-gray-600',
  warning: 'bg-amber-100 text-amber-700',
  info: 'bg-sky-100 text-sky-700',
  success: 'bg-green-100 text-green-700',
}

const sizeClasses: Record<string, string> = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1',
}

export function Badge({ label, variant = 'primary', size = 'sm' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {label}
    </span>
  )
}
