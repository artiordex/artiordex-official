/*
=============================================================================
파일명: DecisionArt.tsx
경로: apps/src/pages/home/film/DecisionArt.tsx
목적: 시장 자료 수집부터 고객과의 전략 수립까지 하나의 화면에서 연결하고 마지막에 심벌을 표시함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { memo } from 'react';

import { DustArt } from './DustArt';
import { BrandName, owl } from './Identity';
import { Outlook } from './Outlook';
import { Signals } from './Signals';
import { ease, mix } from './timing';

import type { Messages } from '@/i18n';

const Lighting = memo(function Lighting() {
  return (
    <defs>
      <linearGradient id="ds-sky" x1="0" y1="0" x2=".9" y2="1">
        <stop stopColor="#f9fbff" />
        <stop offset=".5" stopColor="#f0f6ff" />
        <stop offset="1" stopColor="#c9e0ff" />
      </linearGradient>
      <radialGradient id="ds-glow">
        <stop stopColor="#fff" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ds-floor">
        <stop stopColor="#2252ab" stopOpacity=".33" />
        <stop offset="1" stopColor="#235be4" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ds-azure">
        <stop stopColor="#71bafa" stopOpacity=".72" />
        <stop offset="1" stopColor="#80b4ff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="ds-rim" x2="0" y2="1">
        <stop stopColor="white" />
        <stop offset=".72" stopColor="#c0d9ff" />
        <stop offset="1" stopColor="#94bbf7" />
      </linearGradient>
      <linearGradient id="ds-ink" x1="0" y1="0" x2=".9" y2="1">
        <stop stopColor="#4dbbff" />
        <stop offset=".49" stopColor="#2261ff" />
        <stop offset="1" stopColor="#0b36bd" />
      </linearGradient>
      <linearGradient id="ds-glass" x1=".26" y1="0" x2=".75" y2="1">
        <stop stopColor="#fff" stopOpacity=".99" />
        <stop offset=".54" stopColor="#f2f9ff" stopOpacity=".97" />
        <stop offset="1" stopColor="#dfedff" stopOpacity=".95" />
      </linearGradient>
      <linearGradient id="ds-graph" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#287aff" stopOpacity=".44" />
        <stop offset="1" stopColor="#76c5ff" stopOpacity=".02" />
      </linearGradient>
      <linearGradient id="ds-path" x1="0" y1="1" x2="1" y2="0">
        <stop stopColor="#1835d9" />
        <stop offset="1" stopColor="#10b1f9" />
      </linearGradient>
      <linearGradient id="ds-wipe" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#559eff" />
        <stop offset=".28" stopColor="#1544c3" />
        <stop offset=".82" stopColor="#030c22" />
      </linearGradient>
      <radialGradient id="ds-finale">
        <stop stopColor="#0a327c" />
        <stop offset=".48" stopColor="#061c50" />
        <stop offset="1" stopColor="#030c22" />
      </radialGradient>
    </defs>
  );
});

const phases = ['DATA', 'AI', 'INSIGHT', 'CONSULTING'];
function Headline({ mobile, t, lines }: { mobile: boolean; t: number; lines: string[] }) {
  const index = Math.min(3, Math.floor(t / 5));
  const start = index * 5;
  const arrive = ease(t, start + (index === 0 ? 0.51 : 0), start + (index === 0 ? 1.22 : 0.56));
  const exit = ease(t, start + 4.45, start + 5);
  if (!arrive || exit === 1) return null;
  const parts = lines[index].split('\n');
  const width = Math.max(
    ...parts.map(line =>
      [...line].reduce((n, c) => n + (/[^\u0000-\u02ff]/.test(c) ? 0.955 : c === ' ' ? 0.27 : 0.56), 0),
    ),
  );
  const font = Math.min(mobile ? 76 : 74, (mobile ? 664 : 472) / width);
  const advance = ease(t, start + (index === 0 ? 0.66 : 0.12), start + (index === 0 ? 1.34 : 0.66));
  const x = mobile ? 380 : 91;
  const y = mobile ? 176 : 272;
  return (
    <g
      data-headline=""
      textAnchor={mobile ? 'middle' : 'start'}
      opacity={arrive * (1 - exit)}
      transform={`translate(${x} ${y + 43 * (1 - arrive) - 34 * exit})`}
    >
      <g transform={`translate(${mobile ? -phases[index].length * 9 - 32 : 3} 0)`}>
        <g stroke="#215cea" strokeWidth="4.6" strokeLinecap="round">
          <path d="M0 -2L9 -15M10 -2L19 -15M20 -2L29 -15" />
        </g>
        <text
          x="47"
          y="0"
          fill="#2056df"
          fontWeight="765"
          fontSize={mobile ? 25 : 22}
          letterSpacing="3.6"
          textAnchor="start"
        >
          {phases[index]}
        </text>
      </g>
      {parts.map((word, i) => (
        <text
          key={i}
          opacity={i ? advance : 1}
          y={38 + font * (0.92 + 1.18 * i) + i * (1 - advance) * 46}
          fontSize={font}
          fontWeight="760"
          letterSpacing="-.054em"
          fill={i ? '#1658ec' : '#0a1e43'}
        >
          {word}
        </text>
      ))}
    </g>
  );
}

function Stage({ t, mobile, steps }: { t: number; mobile: boolean; steps: string[] }) {
  const focus = ease(t, 4.3, 6.4) * (1 - ease(t, 9.5, 10.8));
  const arrive = ease(t, 0.28, 1.54);
  const room = ease(t, 14.3, 15.74);
  const slide = Math.sin((t - 3) * 0.66);
  const x = mobile ? 380 : 974;
  const y = mobile ? 755 : 388;
  const scale = (mobile ? 0.808 : 0.96) * (1 + 0.015 * slide + 0.19 * (1 - arrive));
  return (
    <g>
      <rect x="-1880" y="-1460" width="5400" height="3800" fill="#eaf4ff" />
      <rect x="-420" y="-430" width="2240" height="1990" fill="url(#ds-sky)" />
      <ellipse
        cx={x + 112 * slide}
        cy={y + 147}
        rx="700"
        ry="550"
        fill="url(#ds-azure)"
        opacity={0.35 + focus * 0.53}
      />
      <ellipse
        cx={x - 207 + slide * 102}
        cy={y - 71}
        rx="620"
        ry="508"
        fill="url(#ds-glow)"
        opacity={0.86 - focus * 0.54}
      />
      <ellipse
        cx={mobile ? 381 : 259}
        cy={mobile ? 205 : 377}
        rx="630"
        ry="471"
        fill="url(#ds-glow)"
        opacity=".97"
      />
      <g opacity={0.55 * (1 - room)}>
        <ellipse
          cx={x}
          cy={y - 12}
          rx={512 + slide * 26}
          ry={511 + slide * 26}
          fill="none"
          stroke="white"
          strokeWidth="1.8"
        />
        <ellipse
          cx={x}
          cy={y - 12}
          rx={563 + slide * 45}
          ry={563 + slide * 45}
          fill="none"
          stroke="white"
          strokeWidth=".9"
        />
      </g>
      {room > 0 && (
        <g opacity={room * 0.5} transform={`translate(${x} ${y})`}>
          <path d="M-497 -937V200L-218 162V-937M133 -937V152L370 197V-937" fill="white" opacity=".54" />
          <path
            d="M-176 -943V125H848M265 -943V125M461 -943V125M-362 -943V125"
            fill="none"
            stroke="white"
            strokeWidth="7"
          />
          <path d="M-660 504L-235 125H972V504Z" fill="white" opacity=".58" />
          <path d="M-114 125L-620 744M233 125L867 744" stroke="white" strokeWidth="3" opacity=".89" />
        </g>
      )}
      <g
        opacity={ease(t, 0.28, 0.92)}
        transform={`translate(${x + 58 * (1 - arrive)} ${y}) scale(${scale}) translate(-450 -315)`}
      >
        {t < 10.45 && <Signals t={t} />}
        {t > 7.1 && <Outlook t={t} steps={steps} />}
      </g>
    </g>
  );
}

type Props = { t: number; mobile: boolean; messages: Messages['film'] };
export function DecisionArt({ t, mobile, messages }: Props) {
  const intro = 1 - ease(t, 0.16, 0.79);
  const end = ease(t, 19.36, 19.99);
  const cx = mobile ? 380 : 720;
  const cy = mobile ? 630 : 405;
  const size = mobile ? 164 : 190;
  const caption = messages.captions[5];
  return (
    <>
      <DustArt t={t} mobile={mobile} caption={caption} finaleStart={20} />
      {t < 20 && (
        <svg
          className="film-art"
          viewBox={mobile ? '0 0 760 1260' : '0 0 1440 810'}
          data-frame={Math.round(t * 30)}
          aria-hidden="true"
        >
          <Lighting />
          {intro < 1 && <Stage t={t} mobile={mobile} steps={messages.decisionSteps} />}
          <Headline t={t} mobile={mobile} lines={messages.decisionCaptions} />
          {intro > 0 && (
            <g transform={`translate(${cx} ${cy})`} opacity={intro}>
              <rect x="-2250" y="-1550" width="4500" height="3100" fill="#f4f8ff" />
              <g transform={`scale(${1 - 0.085 * (1 - intro)})`}>
                <image
                  href={owl}
                  x={(mobile ? 0 : -241) - size / 2}
                  y={(mobile ? -110 : -24) - size / 2}
                  width={size}
                  height={size}
                />
                <BrandName caption={caption} mobile={mobile} opacity={1} position={1} />
              </g>
            </g>
          )}
          {end > 0 && (
            <g transform={`translate(${cx} ${cy})`}>
              <path
                transform={`translate(${mix(1650, -2370, end)} 0)`}
                d="M700 -1500Q-555 0 700 1500H5400V-1500Z"
                fill="url(#ds-wipe)"
              />
              <g opacity={ease(t, 19.71, 19.99)}>
                <rect x="-2250" y="-1550" width="4500" height="3100" fill="#030c22" />
                <ellipse rx={mobile ? 675 : 980} ry={mobile ? 820 : 660} fill="url(#ds-finale)" />
                <ellipse rx="616" ry="240" fill="url(#ds-azure)" opacity=".09" />
              </g>
            </g>
          )}
        </svg>
      )}
    </>
  );
}
