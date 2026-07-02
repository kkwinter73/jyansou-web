import type { TileKind } from '@jyansou/core';

// 牌面をSVGで描画（画像アセット不要）。viewBox 100x134（牌のアスペクト比）。
const CN = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
const HONOR = ['東', '南', '西', '北', '白', '發', '中'];
const HONOR_COLOR = ['#1a2340', '#1a2340', '#1a2340', '#1a2340', '#2563eb', '#1f7a3d', '#c0272d'];

// 筒子・索子の粒の配置（1〜9）。座標は viewBox 空間。
const LAYOUT: Record<number, [number, number][]> = {
  1: [[50, 67]],
  2: [[50, 40], [50, 94]],
  3: [[26, 34], [50, 67], [74, 100]],
  4: [[34, 42], [66, 42], [34, 92], [66, 92]],
  5: [[34, 40], [66, 40], [50, 67], [34, 94], [66, 94]],
  6: [[34, 34], [66, 34], [34, 67], [66, 67], [34, 100], [66, 100]],
  7: [[26, 30], [50, 30], [74, 30], [34, 72], [66, 72], [34, 102], [66, 102]],
  8: [[34, 28], [66, 28], [34, 55], [66, 55], [34, 82], [66, 82], [34, 109], [66, 109]],
  9: [[30, 34], [50, 34], [70, 34], [30, 67], [50, 67], [70, 67], [30, 100], [50, 100], [70, 100]],
};

function Pin({ n, red }: { n: number; red: boolean }) {
  const ring = red ? '#c0272d' : '#2b6cb0';
  const core = red ? '#e23b3b' : '#2b6cb0';
  const r = n === 1 ? 20 : 12; // 一筒は大きく
  return (
    <>
      {LAYOUT[n].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#eef3fb" stroke={ring} strokeWidth={r * 0.28} />
          <circle cx={x} cy={y} r={r * 0.42} fill={core} />
        </g>
      ))}
    </>
  );
}

function Sou({ n, red }: { n: number; red: boolean }) {
  const mid = Math.floor(LAYOUT[n].length / 2);
  const h = n === 1 ? 38 : 26; // 一索は長く
  return (
    <>
      {LAYOUT[n].map(([x, y], i) => {
        const isRed = red && LAYOUT[n].length % 2 === 1 && i === mid;
        return (
          <g key={i}>
            <rect x={x - 4} y={y - h / 2} width={8} height={h} rx={4} fill={isRed ? '#c0272d' : '#2f855a'} />
            <rect x={x - 1.5} y={y - h / 2 + 2} width={3} height={h - 4} rx={1.5} fill="#d7f0e0" opacity={0.5} />
          </g>
        );
      })}
    </>
  );
}

function Man({ n, red }: { n: number; red: boolean }) {
  return (
    <>
      <text x={50} y={52} textAnchor="middle" dominantBaseline="central" fontSize={50} fontWeight={700}
        fill={red ? '#c0272d' : '#1a2340'} fontFamily="'Hiragino Mincho ProN', serif">
        {CN[n - 1]}
      </text>
      <text x={50} y={102} textAnchor="middle" dominantBaseline="central" fontSize={40} fontWeight={800}
        fill="#b91c1c" fontFamily="'Hiragino Mincho ProN', serif">
        萬
      </text>
    </>
  );
}

export function TileFace({ kind, red = false }: { kind: TileKind; red?: boolean }) {
  let body: React.ReactNode;
  if (kind >= 27) {
    const h = kind - 27;
    body = (
      <text x={50} y={70} textAnchor="middle" dominantBaseline="central" fontSize={66} fontWeight={800}
        fill={HONOR_COLOR[h]} fontFamily="'Hiragino Mincho ProN', serif">
        {HONOR[h]}
      </text>
    );
  } else {
    const suit = Math.floor(kind / 9);
    const n = (kind % 9) + 1;
    body = suit === 0 ? <Man n={n} red={red} /> : suit === 1 ? <Pin n={n} red={red} /> : <Sou n={n} red={red} />;
  }
  return (
    <svg className="face-svg" viewBox="0 0 100 134" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {body}
    </svg>
  );
}
