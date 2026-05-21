import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // GitHub Pages 向け静的エクスポート
  output: 'export',

  // GitHub Pages のルーティングに合わせてトレイリングスラッシュを付与
  // /ranking → /ranking/ として出力され、GitHub Pages で正しく解決される
  trailingSlash: true,

  // 静的エクスポートでは Next.js 画像最適化サーバーが不要なため無効化
  images: {
    unoptimized: true,
  },
}

export default nextConfig
