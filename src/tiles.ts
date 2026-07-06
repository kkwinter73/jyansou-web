import type { TileKind } from '@jyansou/core';

const HONORS = ['東', '南', '西', '北', '白', '發', '中'];
const SUIT_MARK = ['m', 'p', 's'];

/** 牌種を表示用ラベルに（数牌=数字+mps、字牌=漢字）。 */
export function tileLabel(kind: TileKind): string {
  if (kind >= 27) return HONORS[kind - 27];
  const suit = Math.floor(kind / 9);
  const num = (kind % 9) + 1;
  return `${num}${SUIT_MARK[suit]}`;
}

const NUM_KANJI = '一二三四五六七八九';
const SUIT_NAME = ['萬', '筒', '索'];

/** 読み上げ用の牌名（例: 五筒・赤五萬・東）。ボタンの aria-label に使う。 */
export function tileA11yLabel(kind: TileKind, red = false): string {
  if (kind >= 27) return HONORS[kind - 27];
  const suit = Math.floor(kind / 9);
  const num = (kind % 9) + 1;
  return `${red ? '赤' : ''}${NUM_KANJI[num - 1]}${SUIT_NAME[suit]}`;
}

/** 牌の色クラス（スート別の色分け）。 */
export function tileSuitClass(kind: TileKind): string {
  if (kind >= 31) return 'dragon';
  if (kind >= 27) return 'wind';
  return SUIT_MARK[Math.floor(kind / 9)];
}

export const WIND_LABEL: Record<string, string> = { E: '東', S: '南', W: '西', N: '北' };
