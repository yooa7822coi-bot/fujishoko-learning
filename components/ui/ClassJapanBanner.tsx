/**
 * クラスジャパン小中学園 もしもアフィリエイトバナー
 *
 * type="horizontal" → 480×54px（横長バナー）
 * type="square"     → 300×250px（スクエアバナー） ← デフォルト
 *
 * インプレッションピクセルも自動で挿入されます。
 */

interface ClassJapanBannerProps {
  type?: 'horizontal' | 'square'
  className?: string
}

export function ClassJapanBanner({ type = 'square', className = '' }: ClassJapanBannerProps) {
  if (type === 'horizontal') {
    return (
      <div className={`flex justify-center ${className}`}>
        {/* クリックリンク (480×54) */}
        <a
          href="//af.moshimo.com/af/c/click?a_id=5586149&p_id=4781&pc_id=12631&pl_id=63257"
          rel="nofollow"
          referrerPolicy="no-referrer-when-downgrade"
          target="_blank"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="//image.moshimo.com/af-img/1835/000000063257.jpg"
            width={480}
            height={54}
            style={{ border: 'none' }}
            alt="クラスジャパン小中学園"
          />
        </a>
        {/* インプレッションピクセル */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="//i.moshimo.com/af/i/impression?a_id=5586149&p_id=4781&pc_id=12631&pl_id=63257"
          width={1}
          height={1}
          style={{ border: 'none' }}
          loading="lazy"
          alt=""
        />
      </div>
    )
  }

  return (
    <div className={`flex justify-center ${className}`}>
      {/* クリックリンク (300×250) */}
      <a
        href="//af.moshimo.com/af/c/click?a_id=5586149&p_id=4781&pc_id=12631&pl_id=63256"
        rel="nofollow"
        referrerPolicy="no-referrer-when-downgrade"
        target="_blank"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="//image.moshimo.com/af-img/1835/000000063256.jpg"
          width={300}
          height={250}
          style={{ border: 'none' }}
          alt="クラスジャパン小中学園"
        />
      </a>
      {/* インプレッションピクセル */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="//i.moshimo.com/af/i/impression?a_id=5586149&p_id=4781&pc_id=12631&pl_id=63256"
        width={1}
        height={1}
        style={{ border: 'none' }}
        loading="lazy"
        alt=""
      />
    </div>
  )
}
