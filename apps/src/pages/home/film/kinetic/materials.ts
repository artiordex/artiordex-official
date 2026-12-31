/*
파일명: materials.ts
경로: apps/src/pages/home/film/kinetic/materials.ts
목적: 사광을 받는 구와 모서리가 둥근 도형, 반투명 렌즈의 SVG 재질을 정의함
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-28
*/
import { owl, titles } from './art';
export const { sin, cos, PI } = Math;
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const clamp = (n: number) => Math.max(0, Math.min(n, 1));
export function ease(t: number, start: number, end: number) {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
}
export function pop(t: number, start: number, d: number) {
  const p = clamp((t - start) / d);
  return 1 - (1 - p) ** 3 * cos(p * 5.6);
}
export const f = (n: number) => Math.round(n * 100) / 100;
export const seq = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join('');
export const g = (body: string, x = 0, y = 0, s = 1, r = 0, opacity = 1, sy = s) =>
  s <= 0 || opacity <= 0
    ? ''
    : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${f(s)} ${f(sy)})" opacity="${f(opacity)}">${body}</g>`;
export const ref = (id: string) => `<use href="#${id}"/>`;
export const dot = (x: number, y: number, r: number, c: string) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/>`;
export const shade = (x: number, y: number, w: number, h: number, opacity = 0.46) =>
  g(ref('shade'), x, y, w, 0, opacity, h);
export const ball = (x: number, y: number, size: number, c: number, squash = 1) =>
  g(ref('ball' + c), x, y, size / squash, 0, 1, size * squash);
export const stroke = (path: string, w: number, c: string) =>
  `<path d="${path}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const colors = [
  ['#b6dfff', '#649eff', '#2364fb', '#143ddf', '#092aaa', '#446cff'],
  ['#fff2bf', '#ffbd62', '#ff812f', '#fc5013', '#d34112', '#ff854a'],
  ['#ddfff5', '#82f7e2', '#34dbc4', '#00b3ac', '#008793', '#4bded6'],
  ['#ffffff', '#ffffff', '#f6f8ff', '#dbe3f3', '#a0afc9', '#e2ebff'],
  ['#efe9ff', '#c7b4ff', '#a07aff', '#7550f4', '#532bd2', '#a898ff'],
  ['#d4faff', '#89defe', '#4fbcff', '#248bfa', '#2963d7', '#62ccff'],
];
function stops(cols: string[], at: number[]) {
  return cols.map((color, i) => `<stop offset="${at[i]}%" stop-color="${color}"/>`).join('');
}
export const linear = (id: string, cols: string[], at: number[], xy = 'x1=".25" x2=".75" y1="0" y2="1"') =>
  `<linearGradient id="${id}" ${xy}>${stops(cols, at)}</linearGradient>`;
function material(i: number) {
  const cols = colors[i];
  const [lit, top, mid, low, dark, edge] = cols;
  const ring = (paint: string, w: number, y: number) =>
    `<circle cy="${y}" r="62" stroke-width="${w}" stroke="${paint}" fill="none"/>`;
  return `<radialGradient id="orb${i}" cx=".31" cy=".19" r=".82">${stops(cols, [0, 21, 49, 78, 92, 100])}</radialGradient>
 ${linear('face' + i, [lit, top, mid, low], [0, 18, 65, 100])}
 ${linear('edge' + i, [top, mid, low, dark, edge], [0, 42, 70, 94, 100])}
 ${linear('inner' + i, [dark, low, mid, top, lit], [0, 30, 59, 87, 100])}
 <g id="ball${i}">${dot(0, 0, 1, 'url(#orb' + i + ')')}</g>
 <g id="ring${i}">
 ${ring('url(#edge' + i + ')', 70, 10)}${ring('url(#inner' + i + ')', 61, -2)}
 ${ring('url(#face' + i + ')', 52, -5)}${ring('url(#face' + i + ')', 46, -7)}
 <path d="M-76 -17 A76 76 0 0 1 4 -83" fill="none" stroke="white" opacity=".25" stroke-width="4" stroke-linecap="round"/></g>
 <g id="cube${i}">
 <rect x="-91" y="-80" width="184" height="178" rx="46" fill="url(#edge${i})"/>
 <rect x="-91" y="-94" width="180" height="174" rx="46" fill="url(#face${i})" stroke="url(#face${i})" stroke-width="3"/>
 <path d="M-83 -42 Q-82 -86 -36 -86 H30" fill="none" opacity=".32" stroke="white" stroke-width="4" stroke-linecap="round"/></g>
 <g id="cross${i}">${seq(2, (k) => `<path d="M0 -64V64 M-64 0H64" transform="translate(0 ${k ? -6 : 7})" fill="none" stroke="url(#${k ? 'face' : 'edge'}${i})" stroke-width="64" stroke-linecap="round"/>`)}</g>`;
}
export const defs = `<defs>
 ${owl}
 ${titles.map(([, d], i) => `<path id="line${i}" d="${d}"/>`).join('')}
 <radialGradient id="shadow"><stop stop-color="#213e87" stop-opacity=".46"/><stop offset=".52" stop-color="#637cae" stop-opacity=".19"/><stop offset="1" stop-color="#899ccc" stop-opacity="0"/></radialGradient>
 <circle id="shade" r="1" fill="url(#shadow)"/>
 <radialGradient id="air" cx=".5" cy=".5" r=".50"><stop stop-color="#e2ecff"/><stop offset=".73" stop-color="#f0f5ff"/><stop offset="1" stop-color="#f9fafc"/></radialGradient>
 ${seq(colors.length, material)}
 ${linear('glass', ['#95ceff', '#ffffff', '#649aff', '#beeaff', '#4587f2', '#e4faff'], [0, 22, 45, 70, 86, 100])}
 ${linear('rim', ['#edfaff', '#6ba0fe', '#3369e8', '#bef1ff', '#658aff'], [0, 35, 62, 78, 100])}
 <radialGradient id="lens" cx=".48" cy=".54" r=".52">
 <stop stop-color="#fff" stop-opacity=".04"/><stop offset=".78" stop-color="#9adbff" stop-opacity=".19"/><stop offset="1" stop-color="#6e95ff" stop-opacity=".6"/></radialGradient>
</defs>`;

export type MeasuredLine = { text: string; width: number };
export function label(line: MeasuredLine, x: number, y: number, size: number) {
  return `<text x="${f(x)}" y="${f(y)}" font-family="Pretendard, sans-serif" font-size="${f(size)}" font-weight="750" textLength="${f((line.width * size) / 100)}" lengthAdjust="spacingAndGlyphs">${line.text}</text>`;
}
