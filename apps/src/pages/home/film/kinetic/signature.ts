/*
파일명: signature.ts
경로: apps/src/pages/home/film/kinetic/signature.ts
목적: 로켓 궤적 위에 공식 심벌이 드러나고 모토의 세 구절이 도입부의 도형으로 변하도록 함
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { owl, titles } from './art';
import { pen } from './drawing';
import {
  label,
  type MeasuredLine,
  ball,
  clamp,
  cos,
  dot,
  ease,
  f,
  g,
  mix,
  PI,
  ref,
  seq,
  shade,
  sin,
} from './materials';
import { mottos } from './mottos';
import { rocket, trajectory, slipstream } from './rocket';
import { pieces } from './scenes';

const outline = owl.match(/<path fill="url\(#plumage\)" d="([^"]+)"/)?.[1] ?? '';
const wing = owl.match(/<path id="wing" fill="#fff" d="([^"]+)"/)?.[1] ?? '';
const face = owl.match(/<path fill="#fff" d="([^"]+)"/)?.[1] ?? '';
const launch = trajectory(15, true);
const cubic = (a: number, b: number, c: number, d: number, u: number) =>
  a * (1 - u) ** 3 + 3 * b * u * (1 - u) ** 2 + 3 * c * u * u * (1 - u) + d * u ** 3;
const markSize = 414;
const earX = (0.374 - 0.586) * markSize,
  earY = (0.174 - 0.637) * markSize;

// 기체와 두 줄의 비행운이 같은 곡선과 접선 방향을 공유함
function sweep(t: number, portrait: boolean) {
  const k = portrait ? 0.94 : 1;
  const x0 = portrait ? 0 : 291,
    y0 = (portrait ? 145 : 0) + launch.y * k;
  const point = (u: number) => [
    cubic(x0, x0, portrait ? 279 : 146, earX, u),
    cubic(y0, portrait ? -48 : -262, portrait ? -288 : -342, earY, u),
  ];
  const phase = clamp((t - 15) / 0.83);
  const u = 0.16 * phase + 0.84 * ease(phase, 0, 1);
  const [x, y] = point(u),
    [xx, yy] = point(u + 0.001);
  const angle = (Math.atan2(yy - y, xx - x) * 180) / PI;
  const scale = launch.s * k * (1 - 0.69 * ease(phase, 0, 0.7) - 0.31 * ease(phase, 0.64, 1));
  const tail = ease(t, 15.47, 16.17);
  const ribbons = seq(2, (i) => {
    if (tail >= u) return '';
    const path = seq(36, (n) => {
      const v = mix(tail, u, n / 35);
      const [a, b] = point(v);
      const [c, d] = point(v + 0.002);
      const heading = Math.atan2(d - b, c - a);
      const offset = (i ? 13 : -9) * sin(PI * v);
      return (n ? 'L' : 'M') + f(a - sin(heading) * offset) + ' ' + f(b + cos(heading) * offset);
    });
    return pen(path, 1, (i ? 6 : 13) * (1 - tail), i ? '#19d8c5' : '#226bfb');
  });
  const hull = g(rocket(t, true, true, true), x, y, scale, angle);
  return g(slipstream(t, true), x0, portrait ? 145 : 0, k, 0, 1 - ease(t, 15, 15.27)) + ribbons + hull;
}

// 이전 시안 비교용으로 두 렌즈가 이동하는 효과를 분리함
function movingEyes(t: number, fill: number) {
  const pupils = seq(2, (i) => {
    const aim = i ? 812 : 540;
    const u = ease(t, 15.8 + i * 0.045, 16.48 + i * 0.09);
    const landing = ease(t, 16.48, 16.73);
    const a = cubic(374, i ? 968 : 54, i ? 1040 : 227, aim, u);
    const b = cubic(174, i ? -80 : 104, i ? 321 : 652, 446, u);
    const lens =
      dot(0, 0, 114, '#fff') +
      dot(0, 0, 62, '#061b4c') +
      g(dot(0, 0, 63, 'url(#window)'), 0, 0, 1, 0, 1 - landing);
    const r = ease(t, 15.71, 15.97) * (0.4 + 0.6 * u + 0.26 * sin(PI * u));
    return g(lens, a, b, r);
  });
  const feather = `<path d="${outline}" fill="url(#plumage)"/><path d="${wing} ${face}" fill="white"/>`;
  return t < 16.74 ? g(feather, 0, 0, 1, 0, fill) + pupils : ref('owl-path');
}

// 심벌 전체를 한 레이어로 채워 눈과 얼굴의 상대 위치를 고정함
function emblem(t: number, portrait: boolean, soft: boolean) {
  const join = soft ? ease(t, 16.49, 16.96) : ease(t, 16.51, 17.02);
  const size = mix(markSize, portrait ? 227 : 238, join);
  const x = (portrait ? 0 : -319) * join,
    y = (portrait ? -193 : -54) * join;
  const fill = ease(t, 16.2, 16.63);
  const trace = 1 - ease(t, 16.38, 16.68);
  const ink = g(
    pen(outline, ease(t, 15.81, 16.47), 20, 'url(#plumage)') + pen(wing, ease(t, 16.1, 16.54), 17, '#06c6df'),
    0,
    0,
    1,
    0,
    trace,
  );
  const icon = ink + (soft ? g(ref('owl-path'), 0, 0, 1, 0, fill) : movingEyes(t, fill));
  const appear = soft ? ease(t, 16.79, 17.05) : ease(t, 16.83, 17.15);
  const w = portrait ? 1.22 : 1.44;
  const word = g(
    '<g fill="#081d43">' + ref('line6') + '</g>',
    (portrait ? 0 : 108) - (titles[6][0] * w) / 2,
    (portrait ? 30 : -7) + (soft ? 7 : 19) * (1 - appear),
    w,
    0,
    appear,
  );
  const out = ease(t, 18.91, 19.23);
  return g(
    `<g transform="translate(${f(x - size * 0.586)} ${f(y - size * 0.637)}) scale(${size / 1000})">${icon}</g>` +
      word,
    0,
    -34 * out,
    1 - 0.035 * out,
    0,
    1 - out,
  );
}

// Pretendard 문구를 절대 좌표로 풀어 글자 획마다 같은 곡률을 적용함
type Vertex = [string, number, number];
function glyphs(path: string): Vertex[] {
  const tokens = path.match(/[A-Z]|-?[\d.]+/g) ?? [];
  const result: Vertex[] = [];
  let x = 0,
    y = 0,
    op = '';
  for (let j = 0; j < tokens.length; ) {
    if (/[A-Z]/.test(tokens[j])) op = tokens[j++];
    if (op === 'Z') {
      result.push(['Z', 0, 0]);
      continue;
    }
    if (op === 'Q') result.push(['Q', Number(tokens[j++]), Number(tokens[j++]) + 35]);
    if (op !== 'V') x = Number(tokens[j++]);
    if (op !== 'H') y = Number(tokens[j++]);
    result.push([op === 'Q' ? ' ' : op === 'M' ? 'M' : 'L', x, y + 35]);
    if (op === 'M') op = 'L';
  }
  return result;
}
const captions = mottos.map((group) => group.map(([width, path]) => ({ width, vertices: glyphs(path) })));
// 회사명이 고정된 뒤 전체 문장의 불투명도를 왼쪽부터 서서히 높임
function reveal(t: number, i: number, color: string, from: number, span: number) {
  const stops = seq(7, (j) => {
    const x = j / 6;
    const at = 17.18 + 0.17 * (from + span * x);
    const alpha = ease(t, at, at + 0.39);
    return `<stop offset="${x}" stop-color="${color}" stop-opacity="${alpha.toFixed(3)}"/>`;
  });
  return `<defs><linearGradient id="motto-${i}">${stops}</linearGradient></defs>`;
}
// 쉼표 앞뒤를 한 구절씩 묶어 두 번째 반동의 높이를 줄이고 원래 기준선에 정착시킴
function bounceY(elapsed: number) {
  if (elapsed < 0.2) return mix(22, -8, ease(elapsed, 0, 0.2));
  if (elapsed < 0.33) return mix(-8, 3.5, ease(elapsed, 0.2, 0.33));
  if (elapsed < 0.45) return mix(3.5, -2.7, ease(elapsed, 0.33, 0.45));
  return mix(-2.7, 0, ease(elapsed, 0.45, 0.59));
}
function wrapText(
  t: number,
  portrait: boolean,
  wording: number,
  soft: boolean,
  bounce: boolean,
  lines?: MeasuredLine[],
) {
  const motto = lines
    ? lines.map((line) => ({ width: line.width, vertices: [] as Vertex[] }))
    : captions[wording];
  const gap = 25;
  const row = motto.reduce((sum, m) => sum + m.width, 0) + gap * 2;
  const stacked = portrait && wording >= 8;
  const topRow = row - motto[2].width - gap;
  const scale = Math.min(
    portrait ? 0.54 : 0.58,
    (portrait ? 610 : 815) / (stacked ? Math.max(topRow, motto[2].width) : row),
  );
  let left = -(stacked ? topRow : row) / 2;
  return motto
    .map(({ width, vertices }, i) => {
      const elapsed = t - 17.12 - (i === 2 ? 0.19 : 0);
      const show = bounce
        ? ease(elapsed, 0, 0.21)
        : soft
          ? Number(t > 17.18)
          : ease(t, 16.94 + i * 0.035, 17.18 + i * 0.035);
      const start = 19.01 + i * 0.05;
      const move = ease(t, start, 19.78 + i * 0.058);
      const bend = ease(t, start + 0.035, 19.74 + i * 0.064);
      const close = ease(t, 19.55 + i * 0.067, 19.8 + i * 0.067);
      const originX = stacked && i === 2 ? 0 : (left + width / 2) * scale;
      const originY =
        (stacked ? (i === 2 ? 176 : 110) : portrait ? 128 : 120) +
        (bounce ? bounceY(elapsed) : (soft ? 0 : 18) * (1 - show));
      left += width + gap;
      if (!show || close >= 1) return '';
      const v = t - 20,
        phase = v * 2.45;
      const index = i === 0 ? 3 : 0;
      const [, px, py, r, a] = pieces[index];
      const k = portrait ? 0.94 : 1;
      const targetX = (portrait ? 0 : 291) + k * (i === 2 ? -45 + 301 * v : px + sin(phase + index) * 12);
      const targetY =
        (portrait ? 145 : 0) + k * (i === 2 ? 8 - 375 * v : py + cos(phase * 0.84 + index * 3) * 15);
      const cx =
        mix(originX, targetX, move) + sin(PI * move) * [portrait ? -30 : -71, 0, portrait ? 30 : 69][i];
      const cy = mix(originY, targetY, move) - sin(PI * move) * [26, 94, 5][i];
      const radius = k * (i === 2 ? 84 : r * 0.96);
      // 글자의 폭을 유지하며 획을 휘고 가늘어진 획을 도입부의 도형으로 연결함
      const flatten = ease(bend, 0.025, 0.39);
      const rotation = (bend * (i === 2 ? -33 : a + sin(index + phase * 0.66) * 15) * PI) / 180;
      const c = cos(rotation),
        s = sin(rotation);
      const curve = (h: number, dy: number) => {
        const sweep = 2 * PI * Math.max(0.0001, bend);
        const angle = sweep * h;
        const rad = mix((width * scale) / sweep, radius, bend);
        const height = dy * scale * (1 - flatten);
        const square = (v: number) =>
          i === 1 ? mix(v, Math.sign(v) * Math.pow(Math.abs(v), 0.48), bend * bend) : v;
        const xx = (rad - height) * square(sin(angle));
        const yy =
          ((rad - height) * -square(cos(angle)) + rad * (1 - bend * bend)) * (i === 0 ? 1 - 0.2 * bend : 1);
        return f(xx * c - yy * s) + ' ' + f(xx * s + yy * c);
      };
      const d =
        flatten >= 1
          ? ''
          : vertices.map(([op, x, y]) => (op === 'Z' ? op : op + curve(x / width - 0.5, y))).join(' ');
      const line = flatten > 0 ? seq(73, (j) => (j ? 'L' : 'M') + curve(j / 72 - 0.5, 0)) : '';
      const color = i === 2 ? '#1c5af1' : '#162e55';
      const from = motto.slice(0, i).reduce((sum, part) => sum + part.width + gap, 0) / row;
      const gradient = !bounce && soft && t < 17.75 ? reveal(t, i, color, from, width / row) : '';
      const letters = lines
        ? g(
            `<g fill="${color}">${label(lines[i], (-width * scale) / 2, 35 * scale, 100 * scale)}</g>`,
            0,
            0,
            1,
            0,
            1 - flatten,
            1 - 0.9 * flatten,
          )
        : d
          ? gradient +
            `<path d="${d}" fill="${gradient ? 'url(#motto-' + i + ')' : color}" opacity="${f(1 - ease(flatten, 0.48, 0.92))}"/>`
          : '';
      return g(
        letters +
          pen(
            line,
            flatten > 0 ? 1 : 0,
            ease(flatten, 0.38, 0.88) * (6 + 5 * sin(PI * bend)),
            i === 1 ? '#159ca8' : '#2463fa',
          ),
        cx,
        cy,
        1,
        0,
        show * (1 - close),
      );
    })
    .join('');
}

export function signature(
  t: number,
  portrait: boolean,
  wording: number,
  version: number,
  lines?: MeasuredLine[],
) {
  const u = ease(t, 19.61, 19.96);
  const v = t - 20,
    k = portrait ? 0.94 : 1;
  const x = (portrait ? 0 : 291) + (-45 + 301 * v) * k;
  const y = (portrait ? 145 : 0) + (8 - 375 * v) * k;
  const r = 87 * k;
  const orb = g(shade(x + 12 * k, y + r * 0.9, 1.38 * r, 0.53 * r, 0.76) + ball(x, y, r, 0), 0, 0, 1, 0, u);
  return (
    (t < 16.18 ? sweep(t, portrait) : '') +
    (t > 15.71 && t < 19.42 ? emblem(t, portrait, version >= 10) : '') +
    wrapText(t, portrait, wording, version >= 10, version >= 12, lines) +
    orb
  );
}
