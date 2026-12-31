/*
파일명: frame.ts
경로: apps/src/pages/home/film/kinetic/frame.ts
목적: 20초 SVG의 문구와 장면, 원본 심벌로 모이는 입자, 반복 경계를 제어함
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { aircraftDefs } from './aircraft';
import { owl, points, titles } from './art';
import { pen } from './drawing';
import { flight, flightDefs } from './flight';
import {
  label,
  type MeasuredLine,
  ball,
  shade,
  pop,
  PI,
  cos,
  defs as baseDefs,
  ease,
  f,
  g,
  mix,
  ref,
  seq,
  sin,
} from './materials';
import { rocketDefs, stardust } from './rocket';
import { clarify, execute, simplify } from './scenes';
import { signature } from './signature';
export const defs = baseDefs + flightDefs + rocketDefs + aircraftDefs;
const outline = owl.match(/<path fill="url\(#plumage\)" d="([^"]+)"/)?.[1] ?? '';
function noise(i: number) {
  const x = sin(72.63 * i + 2) * 4298.295;
  return x - Math.floor(x);
}
function caption(t: number, part: number, vertical: boolean, lines?: MeasuredLine[]) {
  const start = 4 * part;
  const scale = lines
    ? Math.min(
        vertical ? 0.85 : 1.03,
        (vertical ? 620 : 490) / Math.max(lines[part * 2].width, lines[part * 2 + 1].width),
      )
    : vertical
      ? 0.85
      : 1.03;
  const off = ease(t, start + 3.58, start + 4.04);
  return seq(2, (k) => {
    const i = part * 2 + k;
    const p = part === 0 ? 1 : ease(t, start - 0.07 + k * 0.09, start + 0.53 + k * 0.09);
    const x = vertical ? (-(lines?.[i].width ?? titles[i][0]) * scale) / 2 : 0;
    return g(
      `<g fill="${k ? '#215efa' : '#101e3b'}">${lines ? label(lines[i], 0, 0, 100) : ref('line' + i)}</g>`,
      x,
      (k - 0.18) * 111 * scale + 39 * (1 - p) - off * 24,
      scale,
      0,
      p * (1 - off),
    );
  });
}
// 각 프레임에 수천 개의 요소를 만들지 않고 네 가지 색상의 점을 경로로 묶음
function finale(t: number, vertical: boolean, fromRocket = false, invention = false, beadTrail = false) {
  const out = fromRocket ? ease(t, 15.01, 15.44) : ease(t, 14.75, 14.94);
  const seal = ease(t, 13.22, 13.6);
  const ink = ease(t, 13.58, 13.96);
  const join = ease(t, 13.1, 13.63);
  const x = vertical ? 0 : -234 * join,
    y = vertical ? -79 * join : 0;
  const size = mix(328, vertical ? 195 : 207, join);
  const path = ['', '', '', ''];
  if (seal < 1 && !fromRocket) {
    points.forEach((n, i) => {
      const u = noise(i),
        v = noise(i + 601);
      const amount = ease(t, 12 + u * 0.36, 13.04 + v * 0.42);
      const r = (1 - amount) * (200 + u * 680),
        a = v * 6.283 + amount * 1.97;
      const px = f((((n % 80) + 0.5) / 80 - 0.5) * size + r * cos(a) + x);
      const py = f(((Math.floor(n / 80) + 0.5) / 80 - 0.5) * size + r * 0.62 * sin(a) + y);
      const c = n < 80 * 32 ? (v < 0.7 ? 0 : 1) : v < 0.45 ? 2 : 3;
      path[c] += 'M' + px + ' ' + py + 'h.1';
    });
  }
  const colors = ['#1240db', '#257aff', '#10c4f7', '#0798f5'];
  const dust = fromRocket
    ? g(stardust(t + 4, vertical, x, y, size, invention, beadTrail), 0, 0, 1, 0, 1 - seal)
    : g(
        path
          .map((d, i) =>
            d
              ? `<path d="${d}" stroke="${colors[i]}" stroke-width="${[3.4, 4.3, 3.7, 4][i]}" stroke-linecap="round"/>`
              : '',
          )
          .join(''),
        0,
        0,
        1,
        0,
        ease(t, 12, 12.32) * (1 - seal),
      );
  const trace =
    invention && t >= (beadTrail ? 12.99 : 12.79) && t < 13.65
      ? g(
          pen(outline, ease(t, beadTrail ? 12.99 : 12.79, 13.42), 11, '#2267fe'),
          x - size * 0.586,
          y - size * 0.637,
          size / 1000,
          0,
          1 - ease(t, 13.37, 13.65),
        )
      : '';
  const logo = g(ref('owl-path'), x - size * 0.586, y - size * 0.637, size / 1000, 0, seal);
  const w = vertical ? 1.15 : 1.22;
  const word = g(
    `<g fill="#081d43">${ref('line6')}</g>`,
    (vertical ? 0 : 118) - (titles[6][0] * w) / 2,
    (vertical ? 125 : 44) + 23 * (1 - ink),
    w,
    0,
    ink,
  );
  return g(dust + trace + logo + word, 0, 0, fromRocket ? 1 - 0.055 * out : 1, 0, 1 - out);
}
// 영문명 뒤의 마침표가 첫 장면의 파란 구슬로 연결됨
function returnBall(t: number, vertical: boolean) {
  const active = pop(t, 18.57, 0.39);
  const u = ease(t, 18.92, 19.66),
    v = t - 20;
  const launch = vertical ? 260 : 399;
  const line = vertical ? 114 : 32;
  const k = ease(t, 19.09, 19.96);
  const ax = vertical ? 0 : 291,
    ay = vertical ? 145 : 0;
  const scale = vertical ? 0.94 : 1;
  const x = mix(launch, ax + (-45 + 301 * v) * scale, ease(t, 19.05, 19.61));
  const y = mix(line, ay + (8 - 375 * v) * scale, u) - sin(u * PI) * (vertical ? 305 : 286);
  const r = active * mix(12, 87 * scale, k);
  return shade(x + 12 * scale, y + r * 0.9, 1.38 * r, r * 0.53, 0.76 * k) + ball(x, y, r, 0);
}

export function scene(
  t: number,
  vertical = false,
  version = 12,
  wording = version >= 9 ? 8 : version === 7 ? 0 : 1,
  lines?: MeasuredLine[],
) {
  const traced = version >= 7;
  const original = version === 1;
  const extended = version >= 3;
  const invention = version >= 4;
  const beadTrail = version === 5;
  if (extended && t === 20) t = 0;
  const v = extended ? t : t >= 14.68 ? t - 15 : t;
  const entry = !extended && t >= 14.68 ? ease(t, 14.82, 15) : 1;
  const leave = extended ? ease(v, 15.86, 16.43) * (1 - ease(v, 19.1, 19.75)) : ease(v, 11.88, 12.29);
  const ax = vertical ? 0 : 291,
    ay = vertical ? 145 : 0;
  const captionAt = (part: number, at = v) =>
    g(caption(at, part, vertical, lines), vertical ? 0 : -588, vertical ? -318 : 0);
  const graphic = (body: string) => g(body, ax, ay, vertical ? 0.94 : 1);
  let body = '';
  if (v < 4.45)
    body +=
      captionAt(0) +
      graphic(
        v <= 4 || original
          ? simplify(v, false, invention)
          : g(simplify(v, false, invention), 0, 0, 1, 0, 1 - ease(v, 4.06, 4.45)),
      );
  if (v > 3.84 && v < 8.32) body += captionAt(1) + (original ? graphic(clarify(v)) : '');
  if (v > 7.85 && v < (extended ? 16.12 : 12.29))
    body +=
      captionAt(2, extended && v > 10 ? Math.max(10, v - (traced ? 3.48 : 4)) : v) +
      (original ? graphic(execute(v)) : '');
  if (!original && v >= 4 && v < (traced ? 15 : extended ? 16.43 : 12.29))
    body += graphic(flight(v, version));
  const bg = `<rect x="-4000" y="-3000" width="8000" height="6000" fill="#f9fafc"/><ellipse cx="${ax - 130}" cy="${ay + 55}" rx="823" ry="637" fill="url(#air)" opacity="${f((1 - leave) * entry)}"/>`;
  if (extended) {
    const end = traced
      ? t >= 15
        ? signature(t, vertical, wording, version, lines?.slice(6))
        : ''
      : t >= 15.39 && t < 19.44
        ? finale(t - 4, vertical, true, invention, beadTrail)
        : '';
    const again =
      t > 19.33
        ? g(captionAt(0, 0), 0, 16 * (1 - ease(t, 19.35, 19.92)), 1, 0, ease(t, 19.35, 19.92)) +
          graphic(simplify(t - 20, true, invention, traced))
        : '';
    return bg + body + end + again + (!traced && t > 18.57 ? returnBall(t, vertical) : '');
  }
  return bg + g(body, 0, 0, 1, 0, entry * (1 - leave)) + (t >= 12 ? finale(t, vertical) : '');
}
export function art(t: number, width: number, height: number) {
  const vertical = height > width;
  const scale = vertical ? Math.min(width / 744, height / 1100) : Math.min(width / 1400, height / 760);
  return (
    defs + `<g transform="translate(${width / 2} ${height / 2}) scale(${scale})">${scene(t, vertical)}</g>`
  );
}
