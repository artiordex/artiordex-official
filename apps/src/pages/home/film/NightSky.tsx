/*
=============================================================================
파일명: NightSky.tsx
경로: apps/src/pages/home/film/NightSky.tsx
목적: 부엉이 아래를 흐르는 데이터 지형과 빛의 파동을 원근에 맞게 그려냄
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { memo } from 'react';

import { windowAt } from './flight';
import { ease, mix, noise, sequence, turn, unit } from './timing';

export const Weather = memo(function Weather() {
  return (
    <defs>
      <linearGradient id="fl-day" x2=".3" y2="1">
        <stop stopColor="white" />
        <stop offset="1" stopColor="#f0f6ff" />
      </linearGradient>
      <linearGradient id="fl-night" x2="0" y2="1">
        <stop stopColor="#010718" />
        <stop offset=".46" stopColor="#061640" />
        <stop offset=".65" stopColor="#002461" />
        <stop offset="1" stopColor="#010720" />
      </linearGradient>
      <radialGradient id="fl-haze">
        <stop stopColor="#73f4ff" stopOpacity=".78" />
        <stop offset=".21" stopColor="#1f98fb" stopOpacity=".54" />
        <stop offset=".57" stopColor="#1154e2" stopOpacity=".36" />
        <stop offset="1" stopColor="#2461f8" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="fl-glow">
        <stop stopColor="white" />
        <stop offset=".08" stopColor="#cbffff" />
        <stop offset=".23" stopColor="#42deff" stopOpacity=".75" />
        <stop offset=".55" stopColor="#0b7aff" stopOpacity=".42" />
        <stop offset="1" stopColor="#0d7aff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="fl-sheen">
        <stop stopColor="white" stopOpacity=".6" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="fl-fog" x2="0" y2="1">
        <stop stopColor="#0c36b9" stopOpacity="0" />
        <stop offset="1" stopColor="#020626" stopOpacity=".96" />
      </linearGradient>
      <linearGradient id="fl-data">
        <stop stopColor="#1249ff" />
        <stop offset=".27" stopColor="#1d9fff" />
        <stop offset=".47" stopColor="#87f5ff" />
        <stop offset=".59" stopColor="#23c8ff" />
        <stop offset=".82" stopColor="#1455ff" />
        <stop offset="1" stopColor="#55d9ff" />
      </linearGradient>
      <g id="fl-star">
        <circle r="38" fill="url(#fl-glow)" />
        <circle r="2.8" fill="white" />
      </g>
    </defs>
  );
});

const particle = (x: number, y: number) => 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h.01';

function Sky({ t }: { t: number }) {
  const streak = ease(t, 12, 14) * (1 - ease(t, 17.5, 19));
  return (
    <g>
      {sequence(5).map(i => {
        let dots = '';
        for (let n = 0; n < 85; n++) {
          const k = 101 * i + n;
          const speed = 0.25 + i * 0.18;
          const x = noise(k) * 2040 - 1020 + speed * 165 * Math.sin(t * 0.44);
          const y = ((noise(k + 163) * 1800 + (t * 11 + 300 * ease(t, 12, 16)) * speed) % 1800) - 900;
          dots += particle(x, y);
        }
        return (
          <path
            key={i}
            d={dots}
            strokeLinecap="round"
            stroke={i % 2 ? '#8df4ff' : '#fff'}
            strokeWidth={0.9 + 0.39 * i}
            opacity={0.36 + 0.24 * Math.sin(i * 6.8 + t * 1.62)}
          />
        );
      })}
      {sequence(27).map(i => (
        <use
          key={i}
          href="#fl-star"
          opacity={0.42 + 0.32 * Math.sin(t * 1.7 + noise(i) * turn)}
          transform={`translate(${noise(i + 997) * 1810 - 905 + 74 * Math.sin(0.44 * t)} ${noise(i + 777) * 1110 - 805 + 5 * t + 180 * ease(t, 12, 16)}) scale(${0.18 + noise(i) * 0.41} ${0.24 + noise(i) * 0.59 + 0.51 * streak})`}
        />
      ))}
    </g>
  );
}

const rows = sequence(48);
const columns = sequence(12);

function Terrain({ t, mobile }: { t: number; mobile: boolean }) {
  const shift = 120 * Math.sin(t * 0.69) + 60 * Math.cos(t * 1.47);
  const speed = t * 5;
  const rise = ease(t, 12.5, 16);
  const horizon = (mobile ? -78 : -55) + rise * 435 + Math.cos(t * 1.32) * 32;
  const roll = 5.8 * Math.sin(t * 1.04) + 2.6 * Math.sin(t * 1.57);
  const strands = columns.map(() => '');
  const crests = rows.map(i => {
    // 가까운 곳에서 멀어질수록 점 사이 간격과 파고가 함께 줄어들게 투영함
    const z = (i + 1 - (speed % 1)) / rows.length;
    const depth = z * z;
    const across = 500 + (mobile ? 78 : 395) * z;
    const amp = (0.22 + 0.78 * z) * (mobile ? 330 : 225);
    const phase = 5 * z + t * 0.625;
    let contour = '',
      dots = '';
    const count = 132;
    const center = shift * (1 - z * 0.5);
    for (let j = 0; j <= count; j++) {
      const u = (j - 0.5 * count) / (0.5 * count);
      const x = u * across * (mobile ? 1.4 : 2.25) + center;
      const r = (x - center) * 0.0026;
      const banks = 0.6 + 0.68 * Math.sin(r * 1.89 + 0.36 * Math.sin(phase)) ** 2;
      const waves =
        1 +
        0.58 * Math.sin(r * 2.8 + phase * 2.3) +
        0.28 * Math.cos(1.56 * r - phase * 3.55) +
        0.11 * Math.sin(r * 8 + phase * 1.42);
      const y =
        horizon +
        depth * (mobile ? 1250 : 930) -
        amp * (banks * waves - 0.6) +
        z * 29 * Math.sin(phase * 8 + r * 3);
      const xy = x.toFixed(1) + ' ' + y.toFixed(1);
      contour += (j ? 'L' : 'M') + xy;
      dots += 'M' + xy + 'h.01';
      if (j % 12 === 0) strands[j / 12] += (i ? 'L' : 'M') + xy;
    }
    const alpha = unit(z * 9) * unit((1 - z) * 13) * (0.56 + 0.4 * Math.sin(phase * 4.7) ** 2);
    const wave = Math.pow(0.5 + 0.5 * Math.cos((phase * 2.1 - t * 2.6) * 2), 8);
    const beam = unit(1 - Math.abs(z - (((t - 6) * 0.47) % 1)) * 11) ** 2;
    return (
      <g key={i} opacity={alpha}>
        <path
          d={contour}
          fill="none"
          stroke="url(#fl-data)"
          strokeOpacity={0.22 + wave * 0.44 + beam * 0.31}
          strokeWidth={0.45 + 1.18 * depth}
        />
        <path
          d={dots}
          stroke={beam > 0.42 ? '#dcfaff' : wave > 0.58 ? '#96efff' : 'url(#fl-data)'}
          strokeWidth={0.68 + 3.55 * z + wave * 1.3 + beam * 1.4}
          strokeLinecap="round"
        />
      </g>
    );
  });
  return (
    <g transform={`rotate(${roll})`}>
      <ellipse cx={shift} cy={horizon - 23} rx="990" ry="296" fill="url(#fl-haze)" opacity=".86" />
      <ellipse cx={shift} cy={horizon - 24} rx="667" ry="57" fill="url(#fl-haze)" />
      {crests}
      {strands.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#4695ff" opacity=".23" strokeWidth="1" />
      ))}
    </g>
  );
}

export function NightSky({ t, mobile }: { t: number; mobile: boolean }) {
  const dark = windowAt(t, 2.68, 4.65, 20.48, 22.35);
  const mountains = windowAt(t, 4.23, 6.78, 14.55, 16.75);
  return (
    <g>
      <rect x="-1800" y="-1450" width="3600" height="2900" fill="url(#fl-day)" />
      <ellipse rx="770" ry="530" fill="url(#fl-sheen)" />
      {dark > 0 && (
        <g opacity={dark}>
          <rect x="-1800" y="-1250" width="3600" height="2500" fill="url(#fl-night)" />
          <ellipse cy={mix(30, 290, mountains)} rx="1010" ry="624" fill="url(#fl-haze)" opacity=".64" />
          <Sky t={t} />
          {mountains > 0 && (
            <g opacity={mountains}>
              <Terrain t={t} mobile={mobile} />
            </g>
          )}
          <rect
            x="-1800"
            y={mobile ? 280 : 175}
            width="3600"
            height={mobile ? 430 : 301}
            fill="url(#fl-fog)"
          />
        </g>
      )}
    </g>
  );
}
