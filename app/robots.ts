import type { MetadataRoute } from 'next'
import { siteConfig } from '@/data/site'

/**
 * Next.js App Router の動的 robots.txt 生成
 * ビルド時に /robots.txt として出力される
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // 将来的に管理画面・API ルートを追加した場合はここに disallow を追記
        disallow: [
          '/api/',      // API エンドポイント（将来用）
          '/_next/',    // Next.js ビルド成果物
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
