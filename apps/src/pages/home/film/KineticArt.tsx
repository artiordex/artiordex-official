/*
파일명: KineticArt.tsx
경로: apps/src/pages/home/film/KineticArt.tsx
목적: 브랜드 필름 재생기에 가로 및 세로 SVG 모션그래픽을 표시함
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { memo, useMemo } from 'react';

import { defs, scene } from './kinetic/frame';

import { ko } from '@/i18n/ko';

const Paints = memo(function Paints() {
  return <g dangerouslySetInnerHTML={{ __html: defs }} />;
});

// 글자 폭은 언어가 바뀔 때만 재서 짧은 문장과 긴 문장을 같은 화면 안에 배치함
function measure(lines: string[]) {
  if (lines === ko.film.kinetic) return undefined;
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.font = '750 100px Pretendard, sans-serif';
  return lines.map((line) => ({
    text: line.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
    width: Math.max(1, ctx.measureText(line).width),
  }));
}

export function KineticArt({ t, mobile, lines }: { t: number; mobile: boolean; lines: string[] }) {
  const localized = useMemo(() => measure(lines), [lines]);
  return (
    <svg
      viewBox={mobile ? '-372 -550 744 1100' : '-700 -380 1400 760'}
      className="film-art"
      aria-hidden="true"
    >
      <Paints />
      <g dangerouslySetInnerHTML={{ __html: scene(t, mobile, undefined, undefined, localized) }} />
    </svg>
  );
}
