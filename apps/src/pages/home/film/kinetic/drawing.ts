/*
파일명: drawing.ts
경로: apps/src/pages/home/film/kinetic/drawing.ts
목적: 기하 도형과 각 항공기의 외곽선을 따라 그린 후 입체 재질을 드러냄
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { ease, f, g, stroke, seq } from './materials';

export function pen(d: string, p: number, width = 3.2, color = '#296bfc') {
  if (p <= 0) return '';
  return `<path d="${d}" pathLength="1" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${Math.min(1, p).toFixed(3)} 2"/>`;
}

// 각 부품에 같은 진행률을 적용하고 순번에 따라 그리기 시작점을 달리함
export function draft(shape: string, paths: string[], progress: number, id: string, width = 3) {
  if (progress >= 1) return shape;
  if (progress <= 0) return '';
  const opacity = 1 - ease(progress, 0.65, 0.98);
  const lines = paths
    .map((d, i) => {
      const delay = (0.23 * i) / Math.max(1, paths.length - 1);
      return pen(d, ease(progress, delay, delay + 0.48), width, i % 3 === 2 ? '#659ffd' : '#205af0');
    })
    .join('');
  const edge = f(700 * ease(progress, 0.38, 0.98) - 350);
  const reveal =
    progress < 0.38
      ? ''
      : `<defs>
 <linearGradient id="fill-${id}" gradientUnits="userSpaceOnUse" x1="${edge - 48}" x2="${edge + 48}" y1="0" y2="0"><stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <mask id="wipe-${id}" maskUnits="userSpaceOnUse" x="-500" y="-500" width="1000" height="1000"><rect x="-500" y="-500" width="1000" height="1000" fill="url(#fill-${id})"/></mask>
 </defs><g mask="url(#wipe-${id})">${shape}</g>`;
  return g(lines, 0, 0, 1, 0, opacity) + reveal;
}

export function construction(t: number) {
  return seq(
    3,
    (i) =>
      g(stroke('M-277 0H277', 1.6, '#619af8'), 0, (i - 1) * 96, 1, 0, 0.3 * t) +
      g(stroke('M0 -176V176', 1.6, '#619af8'), (i - 1) * 179, 0, 1, 0, 0.27 * t),
  );
}

const circle = (r: number) => `M${r} 0a${r} ${r} 0 1 1 -${r * 2} 0a${r} ${r} 0 1 1 ${r * 2} 0Z`;
const contours: Record<string, string[]> = {
  ring: [circle(94), circle(31), 'M-81 -19A83 83 0 0 1 29 -78'],
  cube: [
    'M-46 -93H45Q91 -93 91 -46V49Q91 95 46 95H-46Q-91 95 -91 48V-47Q-91 -93 -46 -93Z',
    'M-91 42Q-90 79 -46 79H46Q90 78 91 40',
  ],
  cross: [
    'M-32 -32V-64A32 32 0 0 1 32 -64V-32H64A32 32 0 0 1 64 32H32V64A32 32 0 0 1 -32 64V32H-64A32 32 0 0 1 -64 -32Z',
  ],
  ball: [circle(1), 'M-.74 -.19A.74 .74 0 0 1 -.21 -.72'],
};
export function sketchedPiece(shape: string, id: string, t: number, cell: number) {
  const progress = (t + 0.52 - cell * 0.035) / 1.02;
  if (progress >= 1) return shape;
  const paths = contours[id.slice(0, -1)];
  const p = ease(progress, 0, 0.56);
  const lines = paths.map((d) => pen(d, p, id.startsWith('ball') ? 0.049 : 4)).join('');
  return (
    g(lines, 0, 0, 1, 0, 1 - ease(progress, 0.55, 0.94)) + g(shape, 0, 0, 1, 0, ease(progress, 0.46, 0.95))
  );
}
