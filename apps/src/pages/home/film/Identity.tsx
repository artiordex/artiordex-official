/*
=============================================================================
파일명: Identity.tsx
경로: apps/src/pages/home/film/Identity.tsx
목적: 제품 궤도와 부엉이 심벌의 점을 연결해 첫 장면으로 돌아가는 로고 애니메이션을 표시함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { useEffect, useState } from 'react';

import { ease, mix, noise, sequence, turn } from './timing';

export const owl = './images/artiordex-owl.svg';
export type Point = { x: number; y: number; color: string };

// 기존 심벌의 불투명한 색상 영역만 고르게 추출해 입자가 도착할 좌표로 사용함
export function useOwlPoints(side = 36) {
  const [points, setPoints] = useState<Point[]>([]);
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = side;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, side, side);
      const { data } = ctx.getImageData(0, 0, side, side);
      const samples: Point[] = [];
      for (let i = 0; i < side * side; i++) {
        const offset = 4 * i;
        if (data[offset + 3] < 128 || data[offset] > 140) continue;
        samples.push({
          x: ((i % side) + 0.5) / side - 0.5,
          y: (Math.floor(i / side) + 0.5) / side - 0.5,
          color: `rgb(${data[offset]} ${data[offset + 1]} ${data[offset + 2]})`,
        });
      }
      setPoints(samples);
    };
    img.src = owl;
    return () => {
      img.onload = null;
    };
  }, [side]);
  return points;
}

const solutions = ['Kpick', 'KDQ', 'Kdoc', 'Kdata', 'Kgraph', 'KMCP', 'Kflow', 'Kmotion'];

export function Network({ t }: { t: number }) {
  const expand = ease(t, 16.56, 17.72);
  const retract = ease(t, 19.95, 21.14);
  const spread = expand * (1 - retract);
  const rotate = (t - 17) * 0.142;
  return (
    <g opacity={expand * (1 - retract)} transform={`scale(${mix(0.48, 1, spread)})`}>
      <use href="#bf-halo" color="#75abff" opacity=".6" transform={`rotate(${rotate * 120}) scale(1.14)`} />
      {[87, 134, 202, 250].map((r, i) => (
        <circle
          key={r}
          r={r}
          fill="none"
          stroke="#57abff"
          strokeWidth={i === 3 ? 2 : 1}
          opacity=".35"
          strokeDasharray={i % 2 ? '3 8' : undefined}
        />
      ))}
      {solutions.map((name, i) => {
        const a = (i * turn) / solutions.length + rotate - 0.26;
        const arrive = ease(t, 16.68 + i * 0.095, 17.6 + i * 0.095);
        const radius = (i % 2 === 0 ? 253 : 222) * arrive;
        const x = Math.cos(a) * radius;
        const y = Math.sin(a) * radius;
        const p = (t * 0.86 + i * 0.334) % 1;
        return (
          <g key={name} opacity={arrive}>
            <path d={`M0 0L${x} ${y}`} stroke="#6196fb" strokeWidth="1.6" strokeOpacity=".57" />
            <use href="#bf-signal" x={x * (1 - p)} y={y * (1 - p)} />
            <g transform={`translate(${x} ${y}) scale(${arrive})`}>
              <circle r="55" fill="#0c2250" stroke="#4985f6" strokeWidth="1.6" />
              <circle r="50" fill="url(#bf-night)" stroke="#72b4ff" strokeOpacity=".4" />
              <image
                x="-23"
                y="-35"
                width="46"
                height="46"
                href={`./images/products/${name.toLowerCase()}.${name === 'Kdata' ? 'png' : 'svg'}`}
              />
              <text y="34" fill="white" fontWeight="650" fontSize="18" textAnchor="middle">
                {name}
              </text>
            </g>
          </g>
        );
      })}
      <circle r="78" fill="#0d34a1" stroke="#4fdfff" strokeWidth="2" />
      <circle r="64" fill="url(#bf-sphere)" />
      <g transform={`rotate(${t * 65})`} fill="none" stroke="#eefbff" strokeWidth="3.4">
        {sequence(3).map(i => (
          <ellipse key={i} transform={`rotate(${i * 60})`} rx="43" ry="19" />
        ))}
      </g>
      <circle r="7" fill="white" />
    </g>
  );
}

type BrandNameProps = { caption: string; mobile: boolean; opacity: number; position: number };
export function BrandName({ caption, mobile, opacity, position }: BrandNameProps) {
  const scale = mobile ? 0.86 : 1;
  const [first, second] = caption.split('\n');
  return (
    <g
      opacity={opacity}
      transform={`translate(0 ${(1 - position) * 23}) scale(${scale})`}
      textAnchor="middle"
      fill="#071a3c"
    >
      <text x={mobile ? 0 : 91} y={mobile ? 102 : 14} fontSize="118" fontWeight="770" letterSpacing="-5.8">
        Artiordex
      </text>
      <text y={mobile ? 193 : 144} fontSize={mobile ? 39 : 35} fontWeight="540" letterSpacing="-1.1">
        {mobile ? (
          <>
            {first}
            <tspan x="0" dy="1.3em">
              {second}
            </tspan>
          </>
        ) : (
          first + ' ' + second
        )}
      </text>
    </g>
  );
}

type IdentityProps = { t: number; mobile: boolean; caption: string; points: Point[] };
export function Identity({ t, mobile, caption, points }: IdentityProps) {
  const reveal = ease(t, 21.6, 22.03);
  const join = ease(t, 21.89, 22.45);
  const depart = ease(t, 24.19, 25);
  const size = mix(372, mobile ? 164 : 190, join);
  const x = mix(0, mobile ? 0 : -241, join);
  const y = mix(0, mobile ? -110 : -24, join);
  const lockup = join * (1 - ease(t, 24.33, 24.82));
  // 화면의 중심 기준 좌표로 부엉이 오른쪽 눈에서 첫 신호 위치까지 이어짐
  const eyeX = x + 0.226 * size,
    eyeY = y - 0.191 * size;
  const dotX = mix(eyeX, mobile ? -256 : 54, depart);
  const dotY = mix(eyeY, mobile ? 268 : 108, depart) - Math.sin(depart * Math.PI) * 110;
  return (
    <g>
      {t < 22.09 && (
        <g opacity={ease(t, 20.36, 21.22) * (1 - ease(t, 21.73, 22.08))}>
          {points.map(({ x: px, y: py, color }, i) => {
            const k = noise(i);
            const path = ease(t, 20.29 + k * 0.42, 21.33 + k * 0.34);
            const a = noise(i + 75) * turn + path * 1.87;
            const r = (1 - path) * (265 + 500 * k);
            return (
              <circle
                key={i}
                cx={px * size + r * Math.cos(a) + x}
                cy={py * size + r * Math.sin(a) + y}
                r={mix(2 + k * 3.6, 5.2, path)}
                fill={color}
              />
            );
          })}
        </g>
      )}
      <image
        href={owl}
        x={x - size / 2}
        y={y - size / 2}
        width={size}
        height={size}
        opacity={reveal * (1 - ease(t, 24.42, 24.88))}
      />
      <BrandName caption={caption} mobile={mobile} opacity={lockup} position={join} />
      {t > 24 && <use href="#bf-point" x={dotX} y={dotY} opacity={ease(t, 24, 24.34)} />}
    </g>
  );
}
