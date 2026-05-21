'use client'

/**
 * クライアントサイドリダイレクトコンポーネント
 *
 * GitHub Pages 静的エクスポートでは next/navigation の redirect() が
 * 使用できないため、useEffect + router.replace() でリダイレクトします。
 */

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface ClientRedirectProps {
  /** リダイレクト先のパス（例: "/products/surara"） */
  to: string
}

export function ClientRedirect({ to }: ClientRedirectProps) {
  const router = useRouter()

  useEffect(() => {
    router.replace(to)
  }, [router, to])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-gray-400 text-sm">ページを移動中...</p>
    </div>
  )
}
