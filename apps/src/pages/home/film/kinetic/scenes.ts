/*
파일명: scenes.ts
경로: apps/src/pages/home/film/kinetic/scenes.ts
목적: 구슬의 충돌에서 정렬·렌즈·연쇄 작동으로 이어지는 세 장면을 그림
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { sketchedPiece } from './drawing';
import { ball, clamp, cos, dot, ease, f, g, mix, PI, pop, ref, seq, shade, sin, stroke } from './materials';

// 형태, 초기 위치와 반지름, 기울기, 정렬될 칸
export const pieces: [string, number, number, number, number, number][] = [
  ['cube2', 46, -180, 92, 23, 1],
  ['cross4', -40, 180, 81, -17, 7],
  ['ball5', -254, 47, 41, 0, 3],
  ['ring0', -165, -100, 126, -24, 0],
  ['ball1', 235, -84, 61, 0, 2],
  ['cube0', 159, 109, 112, 26, 8],
  ['ring3', -220, 162, 78, 40, 6],
  ['cross3', 231, -207, 40, 17, 5],
];
const sparks = [
  [0, -301, -218, 14],
  [4, 147, -259, 22],
  [2, 308, 33, 22],
  [1, -85, -263, 23],
  [3, -320, -92, 33],
  [0, 68, 271, 20],
  [2, -151, 263, 14],
  [4, -310, 113, 16],
  [5, 270, 173, 16],
];
export function simplify(t: number, entering = false, draw = false, motto = false) {
  const slide = ease(t, 3.52, 4.2);
  const phase = t * 2.45;
  const shapes = pieces
    .map(([id, x, y, r, a, cell], i) => {
      const start = 1.32 + cell * 0.095,
        k = pop(t, start, 0.93),
        q = ease(t, start, start + 0.8);
      const targetX = ((cell % 3) - 1) * 151,
        targetY = (Math.floor(cell / 3) - 1) * 151;
      const bend = sin(PI * q) * 32;
      const xx = mix(x + sin(phase + i) * 12, targetX, k) + Math.sign(y) * bend;
      const yy = mix(y + cos(phase * 0.84 + i * 3) * 15, targetY, k) - Math.sign(x) * bend;
      const rr = mix(r, 69, k) * (1 - ease(t, 3.55 + cell * 0.039, 4.06 + cell * 0.036));
      const rot = (1 - q) * (a + sin(i + phase * 0.66) * 15);
      const appear =
        motto && (id === 'ring0' || id === 'cube2') ? 1 : entering ? pop(t, -0.59 + 0.02 * cell, 0.41) : 1;
      const size = rr / (id.startsWith('ball') ? 1 : 96);
      return (
        shade(
          (xx + 13) * appear,
          (yy + rr * 0.71) * appear,
          rr * 1.42 * appear,
          rr * 0.61 * appear,
          0.68 * appear * (draw ? ease(t, -0.05, 0.4) : 1),
        ) +
        g(
          draw ? sketchedPiece(ref(id), id, t, cell) : ref(id),
          xx * appear,
          yy * appear,
          size * appear,
          rot + 34 * (1 - appear),
          motto && (id === 'cube2' || id === 'ring0') ? ease(t, -0.45 + cell * 0.06, -0.16 + cell * 0.06) : 1,
          appear * size * (id.startsWith('ring') ? 0.8 + 0.2 * q : 1),
        )
      );
    })
    .join('');
  const scatter = sparks
    .map(([c, x, y, r], i) => {
      const k = entering ? 1 - pop(t, -0.51 + 0.015 * i, 0.375) : ease(t, 1.55 + i * 0.045, 2.48 + i * 0.035);
      return ball((1 - k) * (x + 18 * cos(i + phase)), (1 - k) * (y + 18 * sin(phase + i)), r * (1 - k), c);
    })
    .join('');
  const u = clamp(t / 1.35),
    bounce = sin(PI * clamp((t - 0.74) / 0.61));
  const x = mix(-45, 0, u) + 115 * sin(PI * u);
  const y =
    u < 0.55
      ? mix(8, 91, u / 0.55) - 115 * sin((PI * u) / 0.55)
      : mix(91, 0, (u - 0.55) / 0.45) - 114 * bounce;
  const squash =
    1 - 0.16 * Math.exp(-(((t - 0.74) / 0.06) ** 2)) - 0.09 * Math.exp(-(((t - 1.35) / 0.06) ** 2));
  const size = (87 - 18 * ease(t, 1, 1.55)) * (1 - ease(t, 3.84, 4.24));
  if (entering) return shade(10, 284, 335, 52, 0.48 * ease(t, -0.62, -0.16)) + scatter + shapes;
  return g(
    shade(10, 284, 335, 52, 0.48) +
      scatter +
      shapes +
      shade(x + 12, y + size * 0.9, 1.38 * size, size * 0.53, 0.76) +
      ball(x, y, size, 0, squash),
    0,
    -15 * slide,
    1 - 0.16 * slide,
    slide * 15,
  );
}

function column(x: number, base: number, height: number, w: number, c: number) {
  const top = base - height;
  return g(
    `<rect width="${w}" height="${height}" rx="${w / 2}" fill="url(#edge${c})"/>
 <rect x="1" width="${w - 4}" height="${height - 8}" rx="${w / 2 - 2}" fill="url(#face${c})"/>` +
      stroke(`M10 ${height - w / 2}V${w / 2}Q10 12 ${w * 0.44} 9`, 3, '#ffffff46'),
    x - w / 2,
    top,
  );
}
function lens() {
  return (
    shade(14, 150, 175, 44, 0.45) +
    stroke('M91 100L176 186', 42, 'url(#edge0)') +
    stroke('M92 96L175 180', 35, 'url(#face0)') +
    `<circle cy="6" r="136" fill="none" stroke="url(#rim)" stroke-width="23"/>
 <circle r="136" fill="url(#lens)" stroke="url(#glass)" stroke-width="21"/>
 <circle r="141" fill="none" stroke="white" stroke-width="2.5" opacity=".76"/>
 <path d="M-111 -32 A116 116 0 0 1 -12 -115 Q-74 -82 -111 -32" fill="white" opacity=".63"/>` +
    stroke('M-121 -59 A135 135 0 0 1 -32 -131', 5, 'white')
  );
}
export function clarify(t: number) {
  const sweep = ease(t, 4.7, 6.95);
  const lx = -257 + 497 * sweep,
    ly = 75 - 191 * sweep - 30 * sin(sweep * PI);
  const grid = seq(
    5,
    (i) =>
      `<path d="M-298 ${200 - i * 86}h608" fill="none" stroke="#8ba8de" opacity=".43" stroke-width="2" stroke-dasharray="3 10"/>`,
  );
  const rows = [94, 149, 124, 215, 255, 232, 341, 410];
  const columns = rows
    .map((h, i) => {
      const x = -245 + i * 70,
        st = 4.5 + i * 0.254;
      const z = pop(t, st, 0.72),
        d = ease(t, st, st + 0.62),
        out = ease(t, 7.44 + i * 0.04, 7.99 + i * 0.04);
      const c = [5, 5, 2, 5, 0, 2, 0, 0][i];
      const dots = seq(5, (k) => {
        const a = i * 51 + 8 * k;
        const xx = x + cos(a + t) * 23;
        const y = -173 + k * 84 + sin(a + t * 2) * 31;
        const r = 13 + 5 * sin(a + t * 0.76);
        return ball(
          mix(xx, x, d),
          mix(y, 175 - (h * 0.8 * k) / 4, d),
          r * (1 - d),
          [5, 3, 0, 4, 2][(k + i) % 5],
        );
      });
      const height = Math.max(56, h * z);
      return g(dots + g(column(x, 200, height, 54, c), 0, 0, 1, 0, d), x * out, 200 * out, 1 - out);
    })
    .join('');
  const data = grid + columns;
  const l = pop(t, 4.16, 0.78) * (1 - ease(t, 7.18, 7.85));
  const zoom = 1 + 0.24 * l;
  const through =
    l > 0
      ? `<clipPath id="focus-window"><circle cx="${f(lx)}" cy="${f(ly)}" r="${f(l * 126)}"/></clipPath><g clip-path="url(#focus-window)">${dot(lx, ly, l * 129, '#f4faff')}${g(data, lx * (1 - zoom), ly * (1 - zoom), zoom)}</g>`
      : '';
  return g(
    shade(0, 217, 358, 46, 0.52) +
      g(data, 0, 0, 1, 0, 1 - ease(t, 7.58, 8.22)) +
      through +
      g(lens(), lx, ly, l, -10 * cos(sweep * PI)),
    0,
    18,
    1 - ease(t, 7.85, 8.24) * 0.26,
    0,
    ease(t, 3.86, 4.32) * (1 - ease(t, 7.95, 8.29)),
  );
}

// 각 경로는 구슬 중심을 기준으로 계산하며 레일의 앞쪽 면을 따로 덧그림
function guide(d: string, c: number) {
  return (
    g(stroke(d, 53, 'url(#edge' + c + ')'), 0, 17) +
    stroke(d, 51, 'url(#face' + c + ')') +
    stroke(d, 28, 'url(#inner' + c + ')') +
    g(stroke(d, 4, '#ffffff7f'), 0, -17)
  );
}
function ballRoute(t: number) {
  if (t < 8.65) {
    const p = clamp((t - 8) / 0.65);
    return [-228, -338 + 137 * p * p];
  }
  if (t < 9.35) {
    const p = clamp((t - 8.65) / 0.7) ** 1.42;
    return [-228 + 426 * p, -201 + 76 * p - 32 * Math.abs(sin(2 * PI * p)) * (1 - p)];
  }
  if (t < 9.92) {
    const a = (PI * (t - 9.35)) / 0.57;
    return [198 + 85 * sin(a), -61 - 64 * cos(a)];
  }
  if (t < 10.65) {
    const p = (t - 9.92) / 0.73;
    return [198 - 404 * p, 3 + 53 * p];
  }
  if (t < 11.11) {
    const a = (PI * (t - 10.65)) / 0.46;
    return [-206 - 73 * sin(a), 122 - 66 * cos(a)];
  }
  const p = clamp((t - 11.11) / 0.66);
  return [mix(-206, 196, p), 188 - 46 * sin(p * PI) - 32 * p];
}
export function execute(t: number) {
  const [x, y] = ballRoute(t);
  const press = pop(t, 11.73, 0.36);
  const rail = 'M-248 -178L198 -98C311 -78 311 15 198 30L-206 83C-303 96 -303 215 -206 215H195';
  const front = 'M-248 -154L198 -74C311 -54 311 39 198 54L-206 107C-303 120 -303 239 -206 239H195';
  const target = g(
    shade(0, 50, 132, 43, 0.6) +
      `<rect x="-77" y="-5" width="154" height="57" rx="24" fill="url(#edge0)"/><ellipse rx="77" ry="32" fill="url(#face0)"/>` +
      g(
        `<ellipse rx="61" ry="25" fill="url(#edge2)"/><ellipse cy="-10" rx="61" ry="25" fill="url(#face2)"/>` +
          stroke('M-21 -10L-6 -1L21 -20', 9, '#fff'),
        0,
        -12 + press * 13,
      ),
    196,
    207,
  );
  const domino = seq(6, (i) => {
    const xx = 128 - i * 51;
    const p = pop(t, 9.962 + i * 0.092, 0.38);
    const yy = 41 + i * 6.7;
    return (
      shade(xx + 1, yy, 36, 9, 0.7) + g(column(-1, 0, 77, 30, [0, 5, 2, 0, 5, 2][i]), xx, yy, 1, -4 - 70 * p)
    );
  });
  const hints = seq(3, (i) =>
    g(
      stroke('M-10 -14L5 0L-10 14', 9, '#fff'),
      -50 + 52 * i,
      -139 + i * 9,
      1,
      0,
      0.43 + 0.51 * ease(t, 8.8 + i * 0.09, 9.03 + i * 0.09),
    ),
  );
  const sparks = seq(9, (i) => {
    const a = PI * (1.05 + (0.87 * i) / 8),
      r = 55 + 135 * ease(t, 11.68, 12.12);
    return ball(
      196 + r * cos(a),
      165 + r * sin(a),
      [10, 19, 13][i % 3] * ease(t, 11.68, 11.84),
      [1, 2, 0, 4][i % 4],
    );
  });
  const squash =
    1 - 0.16 * Math.exp(-(((t - 8.65) / 0.045) ** 2)) - 0.1 * Math.exp(-(((t - 11.75) / 0.045) ** 2));
  const contact = shade(x + 4, y + 35, 51, 14, 0.82);
  const stage =
    shade(0, 287, 348, 48, 0.48) +
    guide(rail, 5) +
    g(guide('M-248 -178L198 -98', 0), 0, 0) +
    hints +
    g(stroke(front, 17, 'url(#face0)'), 0, 0) +
    domino +
    target +
    sparks +
    (t > 8.61 && t < 11.12 ? contact : '');
  const k = pop(t, 7.86, 0.75);
  return g(
    g(stage, 0, 0, k, -9 * (1 - k)) + ball(x, y + 13 * press, 37 * pop(t, 8, 0.32), 1, squash),
    0,
    -10,
    1,
    -4 * (1 - ease(t, 8, 8.75)),
  );
}
