/*
파일명: rocket.ts
경로: apps/src/pages/home/film/kinetic/rocket.ts
목적: 비행기의 접힌 날개와 동체가 로켓으로 펼쳐지고 기체 표면에서 부엉이 입자가 출발함
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { points } from './art';
import { draft } from './drawing';
import { ball, clamp, cos, dot, ease, f, g, linear, mix, PI, pop, seq, sin, stroke } from './materials';

const vertical = 'x1="0" y1="0" x2="0" y2="1"';
export const rocketDefs = `<defs>
${linear('porcelain', ['#c9e1ff', '#fff', '#f9fcff', '#d2e3ff', '#91ace6', '#c7e2ff'], [0, 13, 37, 67, 92, 100], vertical)}
${linear('paint', ['#558aff', '#84caff', '#418aff', '#1745ed', '#082194', '#4061e9'], [0, 18, 35, 66, 92, 100], vertical)}
${linear('copper', ['#ffa236', '#ffdd87', '#ff9734', '#ff591b', '#cc3d0b'], [0, 22, 40, 78, 100], vertical)}
${linear('metal', ['#3567c5', '#99bff6', '#416fb9', '#102c76', '#557fcb'], [0, 22, 50, 83, 100], vertical)}
${linear('plume', ['#ff5527', '#ff8c1f', '#ffe963'], [0, 62, 100], 'x1="0" x2="1" y1="0" y2="0"')}
<radialGradient id="window" cx=".64" cy=".79" r=".81"><stop stop-color="#3befff"/><stop offset=".52" stop-color="#1e90ff"/><stop offset=".82" stop-color="#104ada"/><stop offset="1" stop-color="#0e249b"/></radialGradient>
</defs>`;

export function trajectory(t: number, invention = false) {
  if (invention) {
    const turn = ease(t, 13.1, 14.19);
    const lift = ease(t, 14.42, 16.48);
    return {
      x: -34 * (1 - turn),
      y: 36 + 10 * turn - 222 * lift,
      r: -14 - 76 * turn,
      s: 0.89 + 0.06 * turn - 0.18 * lift,
    };
  }
  const pull = ease(t, 11.35, 12.58),
    tuck = ease(t, 12.48, 13.12);
  const burst = ease(t, 13.05, 13.77);
  const cruise = ease(t, 13.64, 15.56);
  const dash = ease(t, 15.22, 16.54);
  const wave = sin(cruise * 2 * PI);
  const x = 12 - 76 * tuck + 115 * burst - 56 * cruise + 103 * dash;
  const y = -14 + 65 * tuck - 148 * burst + 75 * cruise + 76 * wave - 130 * dash;
  const r =
    -24 -
    14 * pull -
    6 * tuck +
    28 * burst +
    23 * (sin(cruise * 2 * PI + 0.95) * (1 - dash)) * burst -
    21 * dash;
  const s = 1.15 - 0.16 * tuck + 0.12 * burst - 0.18 * cruise + 0.08 * dash;
  return { x, y, r, s };
}

function engine(t: number, verticalLaunch = false) {
  const power = ease(t, 12.46, 12.86) * 0.33 + 0.67 * ease(t, 13, 13.29);
  const strength = power * (1 - ease(t, 15.23, 15.77));
  const flicker = 1 + 0.046 * sin(t * 52) + 0.028 * sin(t * 27);
  const blaze = `<path d="M0 -24C-55 -55 -116 -9 -184 0C-117 8 -56 57 0 24Z" fill="url(#plume)"/>
 <path d="M1 -14Q-34 -30 -121 0Q-38 28 1 14Z" fill="#fff8b1"/>
 <path d="M0 -8Q-28 -14 -76 0Q-25 16 0 8Z" fill="#fff"/>`;
  const jets = seq(5, (i) => {
    const u = (t * 2.6 + i * 0.37) % 1;
    return g(
      stroke('M-15 0H15', 5, i % 2 ? '#ffd675' : '#ff9942'),
      -70 - 152 * u,
      (i % 2 ? 1 : -1) * (24 + 9 * i),
      sin(PI * u),
      0,
      0.75,
    );
  });
  return g(
    blaze + jets,
    -158,
    0,
    strength * flicker * (verticalLaunch ? 0.79 : 1),
    0,
    1,
    Math.sqrt(strength),
  );
}

// 동체의 여덟 기준점을 같은 순서로 두어 기수와 날개 뿌리가 회전 중에도 이어짐
function fuselage(u: number) {
  const airliner = [
    -277, -25, -209, -36, 171, -45, 242, -6, 296, 13, 262, 30, 218, 59, -210, 49, -277, -25, -277, -25, -277,
    -25,
  ];
  const capsule = [
    -120, -46, -32, -91, 108, -88, 201, -8, 211, 0, 201, 8, 108, 88, -32, 91, -120, 46, -138, 0, -120, -46,
  ];
  const pt = airliner.map((v, i) => f(mix(v, capsule[i], u)));
  return `M${pt.slice(0, 2)}C${pt.slice(2, 8)}Q${pt.slice(8, 12)}C${pt.slice(12, 18)}Q${pt.slice(18)}Z`;
}
function capsule(t: number, morph = 1) {
  const fins = pop(t, 11.89, 0.88);
  const open = pop(t, 11.67, 0.88);
  const port = pop(t, 12.02, 0.72);
  const fin = `<path d="M-98 23Q-147 54 -166 109Q-170 127 -153 118L-43 73L-12 44Z" fill="url(#edge0)"/>
 <path d="M-99 21Q-140 55 -161 108Q-162 116 -150 110L-45 68L-10 46Z" fill="url(#face0)"/>`;
  const engineBlock = `<path d="M-146 -25L-176 -36Q-188 0 -176 36L-146 25Z" fill="url(#metal)"/>
 <path d="M-113 -43L-148 -40Q-162 0 -148 40L-113 43Z" fill="url(#paint)"/>`;
  const body =
    g(engineBlock, 0, 0, 1, 0, ease(morph, 0.4, 0.8)) +
    `<path d="${fuselage(morph)}" fill="url(#porcelain)"/>` +
    g(
      `
 <path d="M102 -63Q127 0 102 63C146 46 179 28 204 7Q212 0 204 -7C178 -29 145 -48 102 -63Z" fill="url(#paint)"/>
 <path d="M87 -67Q114 0 87 67L95 65Q121 0 95 -65Z" fill="url(#copper)"/>
 <path d="M-104 -54Q-123 -2 -104 54L-82 61Q-101 0 -82 -61Z" fill="url(#paint)"/>
 <path d="M-75 -64Q-89 0 -75 64L-71 65Q-85 0 -71 -65Z" fill="#688bda" opacity=".36"/>`,
      0,
      0,
      1,
      0,
      ease(morph, 0.53, 1),
    );
  const glass =
    dot(0, 5, 43, '#3457ac36') +
    dot(0, 0, 43, 'url(#metal)') +
    dot(0, -1, 39, 'url(#porcelain)') +
    dot(0, 0, 33, 'url(#window)') +
    stroke('M-23 -8Q-19 -22 -3 -24', 5, '#ffffffcb') +
    dot(10, -20, 2, '#fff');
  const wing = `<path d="M-165 0Q-116 -23 -31 -10Q-12 -4 -29 6Q-95 25 -165 7Q-174 3 -165 0" fill="url(#paint)"/>
 <path d="M-154 1Q-107 -11 -42 -6" fill="none" stroke="#c8f4ff" stroke-width="3" opacity=".7"/>`;
  const unfolding = ease(morph, 0.1, 0.78);
  return (
    g(fin, 0, 0, 1, 0, 1, -fins * unfolding) +
    g(fin, 0, 0, 1, 0, 1, fins * unfolding) +
    g(body, 0, 0, 1, 0, 1, open) +
    g(glass, 28, 0, port * ease(morph, 0.31, 0.97)) +
    g(wing, -4, 7, fins * unfolding)
  );
}

const start = 15.39,
  speed = 430;
export function rocket(t: number, invention = false, continuous = false, intact = false) {
  if (t <= 11.67 || t >= 16.41) return '';
  const ink = continuous ? (t - 13.07) / 0.94 : (t - 13.24) / 0.96;
  const silhouette = [
    'M-120 -46C-32 -91 108 -88 201 -8Q211 0 201 8C108 88 -32 91 -120 46Q-138 0 -120 -46Z',
    'M-127 -42L-146 -40L-178 -36Q-191 0 -178 36L-146 40L-127 42',
    'M-113 -43Q-184 -126 -156 -118L-45 -73 M-113 43Q-184 126 -156 118L-45 73',
    'M71 0A43 43 0 1 1 -15 0A43 43 0 1 1 71 0ZM102 -63Q127 0 102 63',
    'M-165 0Q-116 -23 -31 -10Q-12 -4 -29 6Q-95 25 -165 7Z',
  ];
  const shape = invention
    ? engine(t < 14.92 ? 12.44 + Math.max(0, t - 14.08) * 2.95 : t, true) +
      (continuous ? capsule(t, ease(t, 13.07, 13.95)) : draft(capsule(t), silhouette, ink, 'lift', 3.5))
    : engine(t) + capsule(t);
  if (intact || t < start) return shape;
  const edge = f((t - start) * speed - 184);
  return `<defs>
 <linearGradient id="breakup" x1="${edge - 18}" x2="${edge + 26}" gradientUnits="userSpaceOnUse" y1="0" y2="0">
 <stop stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="white"/></linearGradient>
 <mask id="debris" maskUnits="userSpaceOnUse" x="-480" y="-220" width="760" height="440"><rect x="-480" y="-220" width="760" height="440" fill="url(#breakup)"/></mask></defs>
 <g mask="url(#debris)">${shape}</g>`;
}
export function slipstream(t: number, invention = false) {
  const speedup = invention ? ease(t, 14.36, 14.92) : ease(t, 12.93, 13.43);
  if (!speedup || t > 15.99) return '';
  const pose = trajectory(t, invention);
  const slashes = seq(20, (i) => {
    const through = (i * 0.621 + 1.87 * t) % 1;
    const x = mix(399, -409, through);
    const y = (i % 2 ? -1 : 1) * (134 + ((61 * i) % 141));
    const w = 19 + ((i * 23) % 65);
    return g(
      stroke('M-' + w + ' 0H' + w, 4 + (i % 5), ['#bdd4ff', '#84b8ff', '#fff', '#94e6ec'][i % 4]),
      x,
      y,
      sin(through * PI),
      0,
      0.76,
    );
  });
  return g(
    slashes,
    0,
    pose.y * 0.43,
    1,
    invention ? -90 : pose.r * 0.72,
    speedup * (1 - ease(t, 15.25, 15.96)),
  );
}

function hash(i: number) {
  const a = sin(54.43 * i + 29.234) * 7211;
  return a - Math.floor(a);
}
// 각 입자가 발생하는 시점에 로켓의 위치와 기울기를 고정해 역방향 탐색에서도 같은 궤도를 유지함
const makeDust = (invention: boolean) =>
  points.map((n, i) => {
    const a = hash(i),
      b = hash(i + 131),
      v = hash(i + 3213),
      branch = i % 3;
    const px = -170 + 373 * a;
    const fin = px < -50 && i % 4 === 1;
    const h = fin
      ? 117 - ((px + 170) / 120) * 56
      : px < -123
        ? 37
        : 73 * Math.sqrt(Math.max(0.008, 1 - ((px - 13) / 196) ** 2));
    const py = fin ? h * (b > 0.5 ? 1 : -1) * (1 - 0.46 * v) : (2 * b - 1) * h;
    const at = start + (px + 184) / speed + (v - 0.5) * 0.095;
    const { x, y, r, s } = trajectory(at, invention);
    const angle = (r * PI) / 180;
    const dx = x + s * (px * cos(angle) - py * sin(angle));
    const dy = y + s * (px * sin(angle) + py * cos(angle));
    return {
      at,
      dx,
      dy,
      branch,
      phase: 6.28 * hash(i + 4007),
      spread: hash(i + 5790),
      arrive: 16.99 + 0.33 * a + 0.22 * v,
      tx: ((n % 80) + 0.5) / 80 - 0.5,
      ty: (Math.floor(n / 80) + 0.5) / 80 - 0.5,
      tone: Math.floor(n / 80) < 30 ? (v < 0.7 ? 0 : 1) : v < 0.45 ? 2 : 3,
    };
  });

const dust = makeDust(false);
const risingDust = makeDust(true);
export function stardust(
  t: number,
  portrait: boolean,
  x: number,
  y: number,
  size: number,
  invention = false,
  continuous = false,
) {
  if (t < start || t >= 17.6) return '';
  const paths = ['', '', '', '', ''];
  let beads = '';
  const grains = invention ? risingDust : dust;
  for (const [i, p] of grains.entries()) {
    if (t < p.at) continue;
    const u = clamp((t - p.at) / (p.arrive - p.at));
    const q = 1 - u;
    const a = (portrait ? 0 : 291) + (portrait ? 0.94 : 1) * p.dx;
    const b = (portrait ? 145 : 0) + (portrait ? 0.94 : 1) * p.dy;
    const curl = sin(PI * u);
    const phase = p.phase + 3.7 * u;
    const width = (32 + 176 * p.spread ** 3) * curl;
    const lane = p.branch - 1;
    const destX = x + p.tx * size,
      destY = y + p.ty * size;
    if (continuous) {
      // 세 줄의 색 구슬이 각자 같은 곡선을 따라간 뒤 심벌의 표본 위치로 퍼짐
      const w = (6 + 28 * p.spread ** 3) * curl;
      const tx = portrait ? -238 : -207;
      const px =
        a * q ** 3 +
        3 * q * q * u * ((portrait ? 222 : 318) + lane * 66) +
        3 * q * u * u * (tx - lane * 84) +
        destX * u ** 3 +
        w * cos(phase);
      const py =
        b * q ** 3 +
        3 * q * q * u * ((portrait ? 338 : 234) + lane * 105) +
        3 * q * u * u * ((portrait ? 164 : 198) + lane * 92) +
        destY * u ** 3 +
        w * sin(phase);
      if (i % 56 === 0) beads += ball(px, py, (7 + p.spread * 7) * curl, [0, 5, 2][p.branch]);
      if (u > 0.61 + 0.19 * p.spread || i % 4 === 0 || u < 0.12 + 0.16 * p.spread) {
        const tone = u < 0.64 + 0.17 * p.spread ? [0, 2, 4][p.branch] : p.tone;
        paths[tone] += 'M' + f(px) + ' ' + f(py) + 'h.1';
      }
      continue;
    }
    const px =
      a * q * q * q +
      3 * q * q * u * (a - (invention ? 75 : 259)) +
      3 * q * u * u * (portrait ? -164 : -330) +
      destX * u * u * u +
      width * cos(phase) +
      lane * 56 * sin(2 * PI * u) * curl;
    const py =
      b * q * q * q +
      3 * q * q * u * (b + (invention ? 282 : 100) + lane * 113) +
      3 * q * u * u * (182 + lane * 128) +
      destY * u * u * u +
      width * sin(phase) -
      lane * 53 * sin(PI * 2 * u) * curl;
    paths[p.tone] += 'M' + f(px) + ' ' + f(py) + 'h.1';
  }
  return (
    paths
      .map((d, i) =>
        d
          ? `<path d="${d}" stroke="${['#1542e6', '#276eff', '#12bcfa', '#018af4', '#20c9b8'][i]}" stroke-width="${[3.7, 3.1, 4.2, 3.5, 4.2][i]}" stroke-linecap="round" fill="none"/>`
          : '',
      )
      .join('') + beads
  );
}
