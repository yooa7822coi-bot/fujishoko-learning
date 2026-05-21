import type { ServiceId, CtaType } from '@/types/service'
import { getAffiliateUrl, getCtaLabel } from '@/lib/affiliateLinks'

interface CtaButtonProps {
  serviceId: ServiceId
  serviceName: string
  type: CtaType
  ctaColor: string
  ctaHoverColor: string
  variant?: 'primary' | 'secondary'
  className?: string
  /** 自動生成されるCTA文言を上書きする（文脈に応じた自然な文言に変更できる） */
  label?: string
  /** ボタン下部に表示する補足テキスト */
  note?: string
}

export function CtaButton({
  serviceId,
  serviceName,
  type,
  ctaColor,
  ctaHoverColor,
  variant = 'primary',
  className = '',
  label: labelOverride,
  note,
}: CtaButtonProps) {
  const url = getAffiliateUrl(serviceId, type)
  const label = labelOverride ?? getCtaLabel(type, serviceName)

  if (variant === 'secondary') {
    return (
      <a
        href={url}
        rel="nofollow noopener sponsored"
        referrerPolicy="no-referrer-when-downgrade"
        target="_blank"
        data-service={serviceId}
        data-cta-type={type}
        className={`block w-full text-center border-2 py-3 px-4 rounded-xl font-bold text-sm transition-opacity hover:opacity-75 ${className}`}
      >
        {label}
        {note && <span className="block text-xs font-normal opacity-70 mt-0.5">{note}</span>}
      </a>
    )
  }

  return (
    <a
      href={url}
      rel="nofollow noopener sponsored"
      referrerPolicy="no-referrer-when-downgrade"
      target="_blank"
      data-service={serviceId}
      data-cta-type={type}
      className={`block w-full text-center text-white py-4 px-4 rounded-xl font-bold text-base transition-all shadow-md hover:shadow-lg active:scale-95 ${ctaColor} ${ctaHoverColor} ${className}`}
    >
      {label} →
      {note && <span className="block text-xs font-normal opacity-80 mt-0.5">{note}</span>}
    </a>
  )
}
