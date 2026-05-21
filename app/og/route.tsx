/**
 * /og — OGP 画像の動的生成ルート
 *
 * next/og (Satori) を使って 1200×630px の OGP 画像を生成します。
 * Edge Runtime で動作し、CDN にキャッシュされます。
 *
 * アクセス URL: /og  または  /og?title=カスタムタイトル
 */

import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

export const runtime = 'edge'
export const revalidate = 86400 // 24 時間キャッシュ

const W = 1200
const H = 630

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const customTitle = searchParams.get('title')

  return new ImageResponse(
    (
      <div
        style={{
          width: W,
          height: H,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(140deg, #022c22 0%, #064e3b 45%, #065f46 100%)',
          padding: '64px 80px',
          position: 'relative',
        }}
      >
        {/* 背景デコレーション 右上 */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            right: -120,
            width: 480,
            height: 480,
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.12)',
            display: 'flex',
          }}
        />
        {/* 背景デコレーション 左下 */}
        <div
          style={{
            position: 'absolute',
            bottom: -80,
            left: -80,
            width: 320,
            height: 320,
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.08)',
            display: 'flex',
          }}
        />

        {/* ターゲットラベル */}
        <div
          style={{
            display: 'flex',
            background: 'rgba(16, 185, 129, 0.2)',
            border: '1px solid rgba(110, 231, 183, 0.4)',
            borderRadius: 40,
            padding: '10px 28px',
            marginBottom: 28,
          }}
        >
          <span style={{ color: '#6ee7b7', fontSize: 24 }}>
            不登校・登校しぶりの子を持つ保護者の方へ
          </span>
        </div>

        {/* メインタイトル */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: 32,
          }}
        >
          <span
            style={{
              color: '#ffffff',
              fontSize: customTitle ? 52 : 62,
              fontWeight: 700,
              lineHeight: 1.25,
              textAlign: 'center',
            }}
          >
            {customTitle ?? '不登校の子におすすめ'}
          </span>
          {!customTitle && (
            <span
              style={{
                color: '#34d399',
                fontSize: 62,
                fontWeight: 700,
                lineHeight: 1.25,
                textAlign: 'center',
                marginTop: 8,
              }}
            >
              オンライン学習比較
            </span>
          )}
        </div>

        {/* サブコピー */}
        <div style={{ display: 'flex', marginBottom: 44 }}>
          <span
            style={{ color: 'rgba(255,255,255,0.75)', fontSize: 26, textAlign: 'center' }}
          >
            出席扱い対応 ・ 発達特性対応 ・ 高校受験サポート
          </span>
        </div>

        {/* サービスバッジ */}
        <div style={{ display: 'flex', gap: 20, marginBottom: 44 }}>
          {[
            { name: 'すらら', rank: '1位' },
            { name: 'クラスジャパン', rank: '2位' },
            { name: '家庭教師の銀河', rank: '3位' },
          ].map((s) => (
            <div
              key={s.name}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.25)',
                borderRadius: 14,
                padding: '12px 28px',
              }}
            >
              <span style={{ color: '#fbbf24', fontSize: 18, fontWeight: 700 }}>
                {s.rank}
              </span>
              <span
                style={{ color: '#ffffff', fontSize: 26, fontWeight: 700, marginTop: 4 }}
              >
                {s.name}
              </span>
            </div>
          ))}
        </div>

        {/* サイトURL */}
        <div style={{ display: 'flex' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 20 }}>
            online-school-for-children.jp
          </span>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
    },
  )
}
