'use client'

import { useState, useEffect, useRef } from 'react'
import { getAffiliateUrl, getCtaLabelByContext } from '@/lib/affiliateLinks'
import type { ServiceId, CtaType } from '@/types/service'

interface StickyCtaProps {
  serviceId: ServiceId
  serviceName: string
  ctaColor: string
  /** スクロール量がこの値を超えたら表示（px） */
  showAfterPx?: number
  /** 表示するCTAの種別 */
  primaryType?: CtaType
}

/**
 * スマホ用固定CTA（モバイルのみ表示）
 * - 指定スクロール量を超えたら下部に固定表示
 * - ✕ボタンで非表示にできる（セッション中は復活しない）
 * - sm以上の画面では非表示
 */
export function StickyCta({
  serviceId,
  serviceName,
  ctaColor,
  showAfterPx = 400,
  primaryType = 'trial',
}: StickyCtaProps) {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const ticking = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) return
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setVisible(window.scrollY > showAfterPx)
          ticking.current = false
        })
        ticking.current = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [dismissed, showAfterPx])

  if (dismissed || !visible) return null

  const url = getAffiliateUrl(serviceId, primaryType)
  const label = getCtaLabelByContext(primaryType, serviceName, 'sticky')

  return (
    /* sm以上では非表示 */
    <div
      className="fixed bottom-0 left-0 right-0 z-50 sm:hidden"
      role="complementary"
      aria-label="サービスへのクイックリンク"
    >
      {/* 半透明背景でコンテンツが見えるように */}
      <div className="bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg px-3 py-3 flex items-center gap-2">
        {/* CTA ボタン */}
        <a
          href={url}
          rel="nofollow noopener sponsored"
          target="_blank"
          data-service={serviceId}
          data-cta-type={primaryType}
          data-position="sticky"
          className={`flex-1 text-center text-white py-3 px-3 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-md ${ctaColor}`}
        >
          {label} →
        </a>

        {/* 閉じるボタン */}
        <button
          onClick={() => setDismissed(true)}
          aria-label="閉じる"
          className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* 広告表示 */}
      <p className="text-center text-xs text-gray-400 pb-1 bg-white/95">
        ※ アフィリエイト広告
      </p>
    </div>
  )
}
