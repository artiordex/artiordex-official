/*
=============================================================================
파일명: FilmArt.tsx
경로: apps/src/pages/home/film/FilmArt.tsx
목적: 25초 필름의 카메라 이동과 장면, 자막, 화면 비율을 같은 재생 시각에 맞춤
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { memo } from 'react';

import { Analysis } from './Analysis';
import { Identity, Network, useOwlPoints } from './Identity';
import { Paint } from './Paint';
import { Sources } from './Sources';
import { chapterAt, duration, ease, mix, noise, sequence, starts } from './timing';

import type { Messages } from '@/i18n';

const Waves = memo(function Waves() {
  return (
    <g fill="none" stroke="url(#bf-flow)">
      {sequence(24).map(i => (
        <path
          key={i}
          strokeWidth={i === 15 ? 2.7 : 1.15}
          opacity={i === 15 ? 0.72 : 0.32}
          d={`M-380 ${540 + i * 8} C 282 ${954 - i * 9} 555 ${343 + i * 22} 982 ${506 + i * 5} S 1496 ${80 + i * 9} 1910 ${95 + i * 16}`}
        />
      ))}
    </g>
  );
});

function Background({ t, mobile }: { t: number; mobile: boolean }) {
  const night = ease(t, 7.45, 8.22) * (1 - ease(t, 20.43, 21.38));
  const pan = ease(t, 7.41, 8.42) * (1 - ease(t, 16.26, 17.75));
  const shift = Math.sin((t / duration) * Math.PI * 4);
  const center = mobile ? 380 : 720;
  const h = mobile ? 630 : 405;
  const calm = ease(t, 20.83, 21.64) * (1 - ease(t, 24.3, 25));
  const lightX = mobile ? 380 : mix(1050, 388, pan);
  const lightY = mobile ? 782 : 405;
  return (
    <g>
      <rect x="-650" y="-650" width="3000" height="2800" fill="#f4f8ff" />
      <ellipse cx={lightX} cy={lightY} rx="766" ry="703" fill="url(#bf-blue-haze)" opacity={1 - calm} />
      <rect x="-650" y="-650" width="3000" height="2800" fill="#030d22" opacity={night} />
      {night > 0 && (
        <g opacity={night}>
          <ellipse cx={lightX} cy={lightY} rx="740" ry="619" fill="url(#bf-dark-haze)" />
          <rect
            x="-200"
            y="-200"
            width="2000"
            height="1800"
            fill="url(#bf-grid)"
            opacity={0.225 * (1 - ease(t, 11, 13))}
          />
        </g>
      )}
      <g
        transform={`translate(${-65 * shift - (mobile ? 495 : 0)} ${(mobile ? 403 : 0) + shift * 39})`}
        opacity={(1 - night * 0.66) * (1 - calm)}
      >
        <Waves />
      </g>
      <g opacity={(1 - calm) * 0.78}>
        {sequence(44).map(i => (
          <circle
            key={i}
            fill={night > 0.5 ? '#74d1ff' : '#377eff'}
            r={noise(i + 3) * 2.7 + 0.8}
            opacity={noise(i + 4) * 0.55 + 0.12}
            cx={noise(i) * center * 2 + Math.cos(i + (Math.PI * 4 * t) / duration) * 39}
            cy={noise(i + 63) * h * 2 + Math.sin(i + (Math.PI * 4 * t) / duration) * 43}
          />
        ))}
      </g>
    </g>
  );
}

function Caption({ t, lines, mobile }: { t: number; lines: string[]; mobile: boolean }) {
  const n = chapterAt(t);
  if (n >= 5) return null;
  const right = n === 2 || n === 3;
  const dark = n >= 2;
  const parts = lines[n].split('\n');
  const x = mobile ? 380 : right ? 796 : 99;
  const y = mobile ? 200 : 367;
  const accent = dark ? '#74d9ff' : '#174ff0';
  const end = starts[n + 1] - [0, 0.51, 0, 0.35, 0.37][n];
  const leave = ease(t, end - 0.55, end);
  const width = Math.max(
    ...parts.map(line =>
      [...line].reduce(
        (total, c) => total + (/[^\u0000-\u02ff]/.test(c) ? 0.956 : c === ' ' ? 0.28 : 0.54),
        0,
      ),
    ),
  );
  const font = Math.min(mobile ? 75 : 81, (mobile ? 657 : 558) / width);
  return (
    <g
      textAnchor={mobile ? 'middle' : 'start'}
      transform={`translate(${x} ${y - leave * 19})`}
      opacity={1 - leave}
    >
      {parts.map((part, i) => {
        const enter = ease(t, starts[n] + 0.04 + i * 0.11, starts[n] + 0.79 + i * 0.11);
        return (
          <text
            key={i}
            fontSize={font}
            fontWeight="745"
            letterSpacing="-.052em"
            opacity={enter}
            y={i * font * 1.19 + (1 - enter) * 51}
            fill={i === 1 ? accent : dark ? '#f4f8ff' : '#091d41'}
          >
            {part}
          </text>
        );
      })}
    </g>
  );
}

export function FilmArt({ t, mobile, messages }: { t: number; mobile: boolean; messages: Messages['film'] }) {
  const points = useOwlPoints();
  const x = mobile ? 380 : 720;
  const y = mobile ? 630 : 405;
  const artY = mobile ? 784 : 399;
  const startX = mobile ? 380 : 1030;
  const analysisX = mobile ? 380 : 392;
  const pull = ease(t, 16.4, 17.58);
  const focus = ease(t, 19.79, 21.09);
  const entry = ease(t, 7.18, 8.18);
  const halo = Math.sin(entry * Math.PI);
  return (
    <svg viewBox={mobile ? '0 0 760 1260' : '0 0 1440 810'} aria-hidden="true" className="film-art">
      <Paint />
      <Background t={t} mobile={mobile} />
      {t < 8.19 && (
        <g transform={`translate(${mix(startX, analysisX, entry)} ${artY})`}>
          <Sources t={t} />
        </g>
      )}
      {halo > 0 && (
        <circle
          cx={mix(startX, analysisX, entry)}
          cy={artY}
          r={100 + entry * 1210}
          fill="url(#bf-light)"
          opacity={halo}
        />
      )}
      {t >= 7.7 && t < 17.47 && (
        <g transform={`translate(${mix(analysisX, startX, pull)} ${artY})`}>
          <Analysis t={t} />
        </g>
      )}
      {t >= 16.56 && t < 21.15 && (
        <g transform={`translate(${mix(mix(analysisX, startX, pull), x, focus)} ${mix(artY, y, focus)})`}>
          <Network t={t} />
        </g>
      )}
      {t >= 20.36 && (
        <g transform={`translate(${x} ${y})`}>
          <Identity t={t} mobile={mobile} caption={messages.captions[5]} points={points} />
        </g>
      )}
      <Caption t={t} lines={messages.captions} mobile={mobile} />
    </svg>
  );
}
