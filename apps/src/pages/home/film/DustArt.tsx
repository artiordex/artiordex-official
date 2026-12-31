/*
=============================================================================
파일명: DustArt.tsx
경로: apps/src/pages/home/film/DustArt.tsx
목적: 원본 부엉이 심벌과 입자 사이의 전환을 재생 시각과 화면 비율에 맞춤
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { useLayoutEffect, useMemo, useRef } from 'react';

import { BrandName, owl, useOwlPoints } from './Identity';
import { createDust, paintDust, sampleSize } from './dust';
import { ease, mix, unit } from './timing';

type Props = { t: number; mobile: boolean; caption: string; finaleStart?: number };

export function DustArt({ t: time, mobile, caption, finaleStart }: Props) {
  // 다른 시안에서도 동일한 5초 구간을 쓰되 화면의 재생 시각과 입자 계산 시각을 분리함
  const offset = time - (finaleStart ?? 0);
  const t =
    finaleStart === undefined ? time : offset < 0 ? 0 : 20 + offset - 1.3 * (1 - ease(offset, 0, 1.82));
  const view = mobile ? '-380 -630 760 1260' : '-720 -405 1440 810';
  const night = ease(t, 9.69, 11.13) * (1 - ease(t, 18.72, 20.22));
  const open = ease(t, 1.42, 2.58);
  const close = ease(t, 22.19, 23.46);
  const settled = 1 - open + close;
  const text = 1 - ease(t, 0.94, 1.5) + ease(t, 23.35, 24.06);
  const size = mix(384, mobile ? 164 : 190, settled);
  const x = mobile ? 0 : -241 * settled;
  const y = (mobile ? -110 : -24) * settled;
  const sweep = (t - 2.43) / 2.65;
  const seal = ease(t, 21.61, 22.28);
  const current = ease(t, 2.55, 7.79) * (1 - ease(t, 19.24, 22.24));
  const dust = useRef<HTMLCanvasElement>(null);
  const points = useOwlPoints(sampleSize);
  const glow = useMemo(() => document.createElement('canvas'), []);
  const field = useMemo(() => createDust(points), [points]);
  const showDust = field.length > 0 && t > 2.1 && t < 22.31;
  const redraw = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    const layer = dust.current;
    if (!layer) return;
    redraw.current = () => paintDust(layer, glow, field, t, night, mobile);
    redraw.current();
    return () => {
      redraw.current = null;
    };
  }, [field, glow, t, night, mobile]);

  // 멈춘 상태로 전체 화면에 들어가도 캔버스가 심벌과 같은 비율을 유지함
  useLayoutEffect(() => {
    if (!showDust || !dust.current) return;
    const sizeObserver = new ResizeObserver(() => redraw.current?.());
    sizeObserver.observe(dust.current);
    return () => sizeObserver.disconnect();
  }, [showDust]);

  if (offset < 0) return null;
  return (
    <>
      <svg className="film-art" viewBox={view} data-frame={Math.round(time * 30)} aria-hidden="true">
        <defs>
          <linearGradient id="dust-air" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop stopColor="#c6f4ff" />
            <stop offset=".46" stopColor="white" />
            <stop offset="1" stopColor="#c8d9ff" />
          </linearGradient>
          <radialGradient id="dust-night">
            <stop stopColor="#0a327c" />
            <stop offset=".48" stopColor="#061c50" />
            <stop offset="1" stopColor="#030c22" />
          </radialGradient>
          <radialGradient id="dust-bloom">
            <stop stopColor="#297bff" stopOpacity=".68" />
            <stop offset=".5" stopColor="#154cf0" stopOpacity=".36" />
            <stop offset="1" stopColor="#0e41fc" stopOpacity="0" />
          </radialGradient>
          {/* 마스크의 대각선과 입자의 이탈 순서를 일치시켜 원화와 점 사이의 경계가 드러나지 않게 함 */}
          <linearGradient id="dust-front" x1=".977" y1=".149" x2=".023" y2=".851">
            <stop offset={unit(sweep - 0.045)} stopColor="white" stopOpacity="0" />
            <stop offset={unit(sweep + 0.13)} stopColor="white" />
          </linearGradient>
          <mask id="dust-cut" maskUnits="userSpaceOnUse" x="-192" y="-192" width="384" height="384">
            <rect x="-192" y="-192" width="384" height="384" fill="url(#dust-front)" />
          </mask>
        </defs>
        <rect x="-2250" y="-1550" width="4500" height="3100" fill="#f4f8ff" />
        <rect x="-1120" y="-900" width="2240" height="1800" fill="url(#dust-air)" opacity={current} />
        {night > 0 && (
          <g opacity={night}>
            <rect x="-2250" y="-1550" width="4500" height="3100" fill="#030c22" />
            <ellipse rx={mobile ? 675 : 980} ry={mobile ? 820 : 660} fill="url(#dust-night)" />
            <ellipse
              rx="645"
              ry="220"
              transform={`rotate(${-18 + (t - 13) * 3})`}
              fill="url(#dust-bloom)"
              opacity=".42"
            />
          </g>
        )}
        {night > 0 && night < 1 && (
          <rect
            x="-2250"
            y="-1550"
            width="4500"
            height="3100"
            fill="#2874ee"
            opacity={Math.sin(Math.PI * night) * 0.48}
          />
        )}
        {(t < 5.49 || seal > 0) && (
          <image
            href={owl}
            x={x - size / 2}
            y={y - size / 2}
            width={size}
            height={size}
            mask={field.length && t >= 2.32 && t < 5.49 ? 'url(#dust-cut)' : undefined}
            opacity={t < 5.49 ? 1 : seal}
          />
        )}
        {text > 0 && <BrandName caption={caption} mobile={mobile} opacity={text} position={text} />}
      </svg>
      {showDust && (
        <canvas
          ref={dust}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            opacity: finaleStart === undefined ? 1 : ease(offset, 0, 0.35),
          }}
        />
      )}
    </>
  );
}
