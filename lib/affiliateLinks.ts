import type { ServiceId, CtaType } from '@/types/service'

// ★ アフィリエイトURLをここ1箇所で集中管理
// ASP審査が完了したら該当URLをASP発行URLに差し替えてください
const AFFILIATE_URLS: Record<ServiceId, Record<CtaType, string>> = {
  // ─── すらら ───────────────────────────────────────────────
  // ASP審査中のため、現在は公式HPのトラッキングURLを使用
  surara: {
    trial:    'https://surala.jp/viability/pc/?ct_0fM565f0GG4b9d03=18.1.90.D5JBOd-ASZXHM4QW.365.D5JBOd-ASZXHM4QW.D5JBOd-ASZXHM4QW',
    document: 'https://surala.jp/', // TODO: ASP審査完了後に差し替え
    contact:  'https://surala.jp/', // TODO: ASP審査完了後に差し替え
  },

  // ─── クラスジャパン小中学園 ──────────────────────────────
  // もしも（moshimo）アフィリエイト: a_id=5578939
  // ※ impressionピクセル: //i.moshimo.com/af/i/impression?a_id=5578939&p_id=4781&pc_id=12631&pl_id=63256
  'class-japan': {
    trial:    'https://af.moshimo.com/af/c/click?a_id=5578939&p_id=4781&pc_id=12631&pl_id=63256',
    document: 'https://af.moshimo.com/af/c/click?a_id=5578939&p_id=4781&pc_id=12631&pl_id=63256',
    contact:  'https://af.moshimo.com/af/c/click?a_id=5578939&p_id=4781&pc_id=12631&pl_id=63256',
  },

  // ─── 家庭教師の銀河 ──────────────────────────────────────
  // ASP審査中のため、現在は公式HP URLを使用
  ginga: {
    trial:    'https://well-stone.info/', // TODO: ASP審査完了後にアフィリエイトURLに差し替え
    document: 'https://well-stone.info/',
    contact:  'https://well-stone.info/',
  },
}

// ============================================================
// 基本CTA文言（自動生成）
// ============================================================
type CtaLabelFn = (serviceName: string) => string

const CTA_LABELS: Record<CtaType, CtaLabelFn> = {
  trial:    (name) => `${name}の無料体験を確認する`,
  document: ()     => '詳しい資料を無料で受け取る',
  contact:  ()     => '無料相談を申し込む',
}

// ============================================================
// コンテキスト別CTA文言
// 文脈に応じた自然な文言でクリック率を改善する
// ============================================================
export type CtaContext =
  | 'hero'          // ファーストビュー直下
  | 'ranking'       // ランキングカード
  | 'comparison'    // 比較表
  | 'review-top'    // 詳細ページ上部（結論後）
  | 'after-pricing' // 料金説明後
  | 'after-merits'  // メリット説明後
  | 'after-reviews' // 口コミ・評判後
  | 'after-faq'     // FAQ後
  | 'article-end'   // 記事末尾
  | 'sticky'        // スマホ固定CTA

const CTA_LABELS_CONTEXT: Record<
  CtaContext,
  Partial<Record<CtaType, CtaLabelFn>>
> = {
  hero: {
    trial:    (name) => `${name}の詳細を見る`,
    document: ()     => '資料を取り寄せて比較する',
    contact:  ()     => '詳細を無料相談で確認する',
  },
  ranking: {
    trial:    (name) => `${name}の無料体験を確認する`,
    document: ()     => '詳しい資料を無料で受け取る',
    contact:  ()     => '料金・詳細を無料相談で確認する',
  },
  comparison: {
    trial:    (name) => `${name}を試してみる`,
    document: ()     => '資料を請求して比較する',
    contact:  ()     => '無料相談で詳細を聞く',
  },
  'review-top': {
    trial:    (name) => `${name}の詳細・料金を公式サイトで確認する`,
    document: ()     => '詳しい資料を無料で取り寄せる',
    contact:  ()     => '無料相談で詳細を確認する',
  },
  'after-pricing': {
    trial:    (name) => `${name}の無料体験で実際に確認する`,
    document: ()     => '料金プランの詳細を資料で確認する',
    contact:  ()     => '個別料金について無料相談する',
  },
  'after-merits': {
    trial:    (name) => `${name}が気になる方は、まず詳細を見てみる`,
    document: ()     => 'さらに詳しい内容を資料で確認する',
    contact:  ()     => '詳しい指導内容を無料相談で聞く',
  },
  'after-reviews': {
    trial:    (name) => `口コミを参考に、${name}を無料で試してみる`,
    document: ()     => '詳しい資料を取り寄せて検討する',
    contact:  ()     => '実際の指導内容を無料相談で確認する',
  },
  'after-faq': {
    trial:    (name) => `${name}の公式サイトで申し込み前に詳細を見る`,
    document: ()     => '詳しい資料を取り寄せてから検討する',
    contact:  ()     => '残った疑問を無料相談で解消する',
  },
  'article-end': {
    trial:    (name) => `${name}の公式サイトで詳細を確認する`,
    document: ()     => '資料を無料で取り寄せて比較する',
    contact:  ()     => '無料相談でお子さんに合うか確認する',
  },
  sticky: {
    trial:    (name) => `${name}の詳細を見る`,
    document: ()     => '資料を無料で受け取る',
    contact:  ()     => '無料相談を確認する',
  },
}

// ============================================================
// 公開関数
// ============================================================

export function getAffiliateUrl(serviceId: ServiceId, type: CtaType): string {
  return AFFILIATE_URLS[serviceId]?.[type] ?? '#'
}

export function getCtaLabel(type: CtaType, serviceName: string): string {
  return CTA_LABELS[type](serviceName)
}

/**
 * コンテキスト（配置場所）に応じた自然なCTA文言を返す
 * @param type   - CTA種別（trial / document / contact）
 * @param serviceName - サービス名（shortName 推奨）
 * @param context - 配置場所のコンテキスト
 */
export function getCtaLabelByContext(
  type: CtaType,
  serviceName: string,
  context: CtaContext,
): string {
  const contextLabels = CTA_LABELS_CONTEXT[context]
  const fn = contextLabels[type] ?? CTA_LABELS[type]
  return fn(serviceName)
}
