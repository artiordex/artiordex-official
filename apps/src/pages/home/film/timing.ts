/*
=============================================================================
파일명: timing.ts
경로: apps/src/pages/home/film/timing.ts
목적: 브랜드 필름의 초 단위 타임라인과 곡선 보간을 정의함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
export const duration = 25;
export const starts = [0, 4, 8, 12, 17, 21];
export const chapterAt = (time: number) => starts.filter(start => time >= start).length - 1;
export const unit = (value: number) => Math.max(0, Math.min(1, value));
export function ease(time: number, from: number, to: number) {
  const t = unit((time - from) / (to - from));
  return t * t * (3 - 2 * t);
}
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const turn = Math.PI * 2;
export const sequence = (count: number) => Array.from({ length: count }, (_, i) => i);
// 같은 시각을 다시 탐색할 때 모든 입자가 같은 위치에 오도록 함
export const noise = (seed: number) => {
  const x = Math.sin(seed * 13.298 + 19.25) * 4712.111;
  return x - Math.floor(x);
};
