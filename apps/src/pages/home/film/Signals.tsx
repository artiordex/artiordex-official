/*
=============================================================================
파일명: Signals.tsx
경로: apps/src/pages/home/film/Signals.tsx
목적: 지구 위의 세 지표를 입체 분석 레이어에 통과시켜 시장 추이로 연결함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { Globe } from './Globe';
import { ease, mix, sequence } from './timing';

const colors = ['#1261f8', '#6248ef', '#00a9b9'];
const tiles = [
  { label: 'MARKET', x: 178, y: 149, angle: -6 },
  { label: 'INDUSTRY', x: 711, y: 211, angle: 6 },
  { label: 'COMPANY', x: 269, y: 506, angle: 4 },
];
const trend = 'M-97 51 L-79 43 L-61 47 L-45 32 L-28 38 L-5 19 L15 23 L34 10 L48 17 L66 6 L78 14 L98 1';

function Marker({ t, i }: { t: number; i: number }) {
  const { label, x, y, angle } = tiles[i];
  const fade = ease(t, 1.05 + i * 0.34, 1.85 + i * 0.34);
  const feed = ease(t, 4.19 + i * 0.13, 5.87 + i * 0.16);
  const ebb = 1 - ease(t, 9.32 + i * 0.045, 10.32);
  if (!fade || !ebb) return null;
  const accent = colors[i];
  const size = (1.04 - 0.312 * feed) * (0.7 + 0.3 * fade) * (0.64 + 0.36 * ebb);
  const shiftX = mix(x + 10 * Math.sin(t * 1.3 + i * 3), 106, feed) + 140 * (1 - ebb);
  const shiftY = mix(y + 9 * Math.sin(t * 1.79 + i * 2.5), 143 + i * 174, feed);
  const turn = angle * (1 - feed);
  const bars = ease(t, 1.27 + i * 0.34, 2.78 + i * 0.34);
  return (
    <g
      opacity={fade * ebb}
      transform={`translate(${shiftX} ${shiftY + 40 * (1 - fade) + (i === 1 ? 33 : 0) * Math.sin(feed * Math.PI)}) rotate(${turn}) scale(${size})`}
    >
      <ellipse cx="0" cy="35" rx="182" ry="92" fill="url(#ds-floor)" />
      <rect x="-121" y="-61" width="242" height="143" rx="25" fill="#93b6eb" opacity=".9" />
      <rect
        x="-121"
        y="-68"
        width="242"
        height="143"
        rx="25"
        fill="url(#ds-glass)"
        stroke="white"
        strokeWidth="3"
      />
      <path d="M-102 -33h13" stroke={accent} strokeWidth="6" strokeLinecap="round" />
      <text x="-78" y="-27" fontWeight="740" fontSize="16" letterSpacing="1.65" fill="#294578">
        {label}
      </text>
      {i === 0 && (
        <>
          <text fill="#0e3988" fontWeight="750" fontSize="32" x="-100" y="6">
            +{(18.6 * bars).toFixed(1)}%
          </text>
          <path d={trend + 'V58H-97Z'} fill="url(#ds-graph)" opacity={bars} />
          <path
            d={trend}
            pathLength="1"
            fill="none"
            stroke={accent}
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray="1"
            strokeDashoffset={1 - bars}
          />
        </>
      )}
      {i === 1 && (
        <>
          <g transform="translate(-56 21) rotate(-90)" fill="none" strokeWidth="15">
            <circle r="30" stroke="#d6e1ff" />
            <circle
              r="30"
              pathLength="1"
              stroke="#35cbda"
              strokeDasharray={`${bars * 0.23} 1`}
              strokeDashoffset="-.667"
            />
            <circle r="30" pathLength="1" stroke={accent} strokeDasharray={`${bars * 0.64} 1`} />
          </g>
          <text x="6" y="21" fontSize="39" fontWeight="760" fill="#3728ab">
            {Math.round(bars * 64)}%
          </text>
          <path stroke="#96b1ef" strokeLinecap="round" strokeWidth="6" d="M10 39h76" />
        </>
      )}
      {i === 2 && (
        <>
          <path d="M-99 52H99" stroke="#c2d8ef" strokeWidth="2" />
          {[32, 61, 50, 69, 42, 80, 62, 86].map((n, j) => {
            const h = n * ease(t, 1.9 + j * 0.08, 2.84 + j * 0.08);
            return (
              <rect
                x={-97 + 25 * j}
                y={51 - h}
                width="16"
                height={h}
                key={j}
                rx="5"
                fill={j > 4 ? '#02a7bb' : '#46cedc'}
                opacity={0.64 + 0.05 * j}
              />
            );
          })}
        </>
      )}
    </g>
  );
}

const layers = [292, 419, 547];
function Gate({ t, i }: { t: number; i: number }) {
  const start = ease(t, 5.16 + i * 0.22, 5.93 + i * 0.22);
  const hide = ease(t, 9.26 + i * 0.08, 10.33);
  const scan = ease(t, 6.05 + i * 0.44, 6.87 + i * 0.44);
  const y = (1 - start) * (i % 2 ? 185 : -152);
  const s = start * (1 - hide);
  if (s === 0) return null;
  const mid = i === 1;
  const color = mid ? 'white' : '#266be8';
  return (
    <g
      opacity={s}
      transform={`translate(${layers[i] + 130 * hide} ${317 + y + 8 * Math.sin(t * 1.47 + i * 0.8)}) matrix(.62 -.34 0 1 0 0)`}
    >
      <rect
        x="-109"
        y="-158"
        width="231"
        height="329"
        rx="32"
        fill={mid ? '#073fcb' : '#5789de'}
        opacity={mid ? 1 : 0.64}
      />
      <rect
        x="-118"
        y="-165"
        width="230"
        height="330"
        rx="32"
        fill={mid ? 'url(#ds-ink)' : 'url(#sg-lens)'}
        stroke={mid ? '#73cbff' : '#fff'}
        strokeWidth="4"
      />
      <path d="M-88 -137H86M-88 136H86" stroke="white" opacity=".74" strokeWidth="2" />
      {mid ? (
        <g>
          {sequence(5).map(j => (
            <path
              key={j}
              d={`M${j * 27 - 54} -105v33m0 144v33M-94 ${j * 26 - 52}h22m144 0h8`}
              stroke="#8fd7ff"
              strokeWidth="5"
              strokeLinecap="round"
              opacity={0.89}
            />
          ))}
          <rect
            x="-77"
            y="-72"
            width="144"
            height="144"
            rx="24"
            stroke="white"
            strokeWidth="4"
            fill="#1d59f4"
            fillOpacity=".78"
          />
          <text x="-7" y="26" fill="white" textAnchor="middle" fontSize="75" fontWeight="765">
            AI
          </text>
        </g>
      ) : (
        <g opacity={0.34 + 0.6 * scan} stroke={color} fill="none" strokeLinecap="round">
          {sequence(5).map(k =>
            i === 0 ? (
              <g key={k} transform={`translate(0 ${k * 44 - 88})`}>
                <rect x="-80" y="-7" width="14" height="14" rx="4" fill="#2381fd" stroke="none" />
                <path d={`M-48 0h${55 + 31 * Math.sin(k * 3.72 + 1)}M53 0h20`} strokeWidth="8" />
              </g>
            ) : (
              <path key={k} d={`M${-71 + k * 34} -101V100`} strokeWidth="2" opacity=".48" />
            ),
          )}
          {i === 2 && (
            <>
              <path
                d="M-80 68L-43 17 -14 39 22 -43 44 -20 75 -88"
                stroke="#0853f5"
                pathLength="1"
                strokeWidth="9"
                strokeLinejoin="round"
                strokeDasharray="1"
                strokeDashoffset={1 - scan}
              />
              <path d="M-80 90L75 -66" strokeWidth="3" strokeDasharray="9 9" opacity=".73" />
            </>
          )}
        </g>
      )}
      <rect
        x="-113"
        y={-154 + 291 * scan}
        width="218"
        height="11"
        fill="white"
        opacity={Math.sin(scan * Math.PI) * 0.83}
        rx="6"
      />
    </g>
  );
}

function Engine({ t }: { t: number }) {
  const open = ease(t, 5.1, 6.24) * (1 - ease(t, 9.15, 10.12));
  if (!open) return null;
  return (
    <g>
      <defs>
        <linearGradient id="sg-lens" x2=".7" y2="1">
          <stop stopColor="#fcffff" />
          <stop offset=".34" stopColor="#deefff" stopOpacity=".87" />
          <stop offset=".64" stopColor="#99d8ff" stopOpacity=".79" />
          <stop offset="1" stopColor="#accaff" stopOpacity=".73" />
        </linearGradient>
      </defs>
      <ellipse cx="436" cy="546" rx="280" ry="44" fill="url(#ds-floor)" opacity={open} />
      {colors.map((c, i) => {
        const d = `M140 ${143 + 174 * i}C220 ${143 + 174 * i} 191 ${248 + 69 * i} 277 ${248 + 69 * i}H518Q570 ${248 + 69 * i} 601 317H782`;
        const reveal = ease(t, 5.61 + i * 0.14, 7.62 + i * 0.14);
        return (
          <g key={i} opacity={open}>
            <path d={d} fill="none" stroke="#fff" strokeWidth="11" />
            <path
              d={d}
              fill="none"
              stroke={c}
              strokeWidth="5.5"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - reveal}
            />
            <path
              d={d}
              fill="none"
              stroke="white"
              strokeLinecap="round"
              strokeWidth="3.6"
              pathLength="1"
              strokeDasharray=".061 .39"
              strokeDashoffset={-t * 0.56 + i * 0.3}
            />
          </g>
        );
      })}
      {layers.map((_, i) => (
        <Gate key={i} i={i} t={t} />
      ))}
    </g>
  );
}

export function Signals({ t }: { t: number }) {
  const turn = ease(t, 4.18, 5.45);
  return (
    <>
      {turn < 1 && (
        <g
          transform={`translate(${450 + 377 * turn} ${315 - 87 * turn}) scale(${1 + 0.055 * Math.sin(t * 0.74) - 0.37 * turn})`}
          opacity={1 - turn}
        >
          <ellipse cy="272" rx="234" ry="35" fill="url(#ds-floor)" opacity=".75" />
          <Globe t={t} />
        </g>
      )}
      <Engine t={t} />
      {tiles.map((tile, i) => (
        <Marker key={tile.label} t={t} i={i} />
      ))}
    </>
  );
}
