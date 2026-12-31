/*
=============================================================================
파일명: Outlook.tsx
경로: apps/src/pages/home/film/Outlook.tsx
목적: 분석 결과를 세 개의 성장 전망으로 펼친 뒤 선택한 안을 실행 단계에 연결함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { Advisors } from './Advisors';
import { ease, mix, sequence } from './timing';

// 예시 수치로 그린 동일한 추이가 분석 결과와 상담 보드에 이어짐
const history =
  'M46 326L74 300L101 315L127 267L153 285L188 228L220 240L249 204L270 224L298 194L317 215L348 187';
const options = [
  {
    tag: 'A',
    gain: 32,
    color: '#765de8',
    y: 95,
    d: 'M348 187 C407 155 415 124 473 137 S538 104 584 95',
    risk: 3,
  },
  {
    tag: 'B',
    gain: 21,
    color: '#1558f5',
    y: 161,
    d: 'M348 187 C387 183 425 138 470 167 S535 163 584 161',
    risk: 2,
  },
  {
    tag: 'C',
    gain: 8,
    color: '#009ca8',
    y: 254,
    d: 'M348 187 C395 210 424 192 465 230 S540 250 584 254',
    risk: 1,
  },
];

function Prediction({ t }: { t: number }) {
  const expose = ease(t, 7.33, 8.96);
  const expand = ease(t, 9.3, 10.8);
  const emphasis = ease(t, 13.18, 13.84);
  const select = ease(t, 16.23, 16.76);
  const scan = ease(t, 10.1, 11.83);
  return (
    <>
      <rect x="39" y="36" width="28" height="6" rx="3" fill="#1854eb" />
      <text x="82" y="46" fontSize="19" fill="#1c3e7a" fontWeight="755" letterSpacing="2.5">
        MARKET
      </text>
      <text x="41" y="117" fontSize="57" fontWeight="765" fill="#0e3274" letterSpacing="-2">
        +18.6%
      </text>
      <g opacity={expand}>
        <rect x="348" y="24" width="363" height="370" rx="19" fill="#e7f0ff" />
        <path d="M348 26V389" stroke="#81a4e0" strokeWidth="2" strokeDasharray="6 7" />
        <text x="373" y="55" fontSize="16" fontWeight="735" fill="#4068a5" letterSpacing="1.85">
          FORECAST
        </text>
        <text
          x="683"
          y="55"
          fontSize="14"
          fontWeight="650"
          fill="#6384b9"
          letterSpacing="1.5"
          textAnchor="end"
        >
          SIMULATION
        </text>
      </g>
      {sequence(5).map(i => (
        <path
          key={i}
          d={`M43 ${148 + 55 * i}H697`}
          opacity=".57"
          stroke="#bcd3f0"
          strokeWidth="1.45"
          strokeDasharray={i === 4 ? 'none' : '5 8'}
        />
      ))}
      <g transform={`translate(46 0) scale(${2.12 - 1.12 * expand} 1) translate(-46 0)`}>
        <path d={history + 'V369H46Z'} fill="url(#ds-graph)" opacity={expose} />
        <path
          d={history}
          fill="none"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - expose}
          stroke="url(#ds-path)"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [127, 267],
          [188, 228],
          [249, 204],
          [348, 187],
        ].map(([x, y], i) => (
          <g
            key={i}
            transform={`translate(${x} ${y}) scale(${1 / (2.12 - 1.12 * expand)} 1)`}
            opacity={ease(expose, 0.24 + 0.2 * i, 0.38 + 0.2 * i)}
          >
            <circle r="8.5" stroke="#205fea" strokeWidth="4.5" fill="white" />
            {i === 3 && (
              <circle
                r={17 + Math.sin(t * 5) * 4}
                fill="none"
                stroke="#2896f9"
                strokeWidth="2"
                opacity=".66"
              />
            )}
          </g>
        ))}
      </g>
      <g opacity={expand}>
        {['Q1', 'Q2', 'Q3', 'Q4'].map((name, i) => (
          <text key={i} x={51 + 89 * i} y="405" fontWeight="625" fontSize="17" fill="#5679ac">
            {name}
          </text>
        ))}
        <path
          d={`M${44 + 304 * scan} 140v229`}
          stroke="#80daff"
          strokeWidth="12"
          opacity={Math.sin(Math.PI * scan) * 0.64}
        />
        {options.map(({ tag, color, gain, y, d, risk }, i) => {
          const start = 10.59 + i * 0.29;
          const draw = ease(t, start, start + 1.28);
          const label = ease(t, start + 0.84, start + 1.53);
          const active = i === 1;
          return (
            <g key={tag} opacity={active ? 1 : 1 - 0.22 * emphasis - 0.48 * select}>
              <path
                d={d}
                stroke={color}
                fill="none"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - draw}
                strokeWidth={active ? 7 + emphasis * 2 : 5}
              />
              <g transform={`translate(${584 + 25 * (1 - label)} ${y})`} opacity={label}>
                <circle r="7.5" stroke={color} strokeWidth="4" fill="white" />
                <rect
                  x="14"
                  y="-23"
                  width="106"
                  height="46"
                  rx="14"
                  fill="white"
                  stroke={color}
                  strokeWidth="1.5"
                />
                {active && (
                  <rect x="14" y="-23" width="106" height="46" rx="14" fill={color} opacity={emphasis} />
                )}
                <text
                  x="66"
                  y="8"
                  fill={active && emphasis > 0.5 ? 'white' : color}
                  fontWeight="740"
                  textAnchor="middle"
                  fontSize="21"
                >
                  {tag} +{gain}%
                </text>
              </g>
              <g opacity={label} transform={`translate(${424 + i * 98} 334)`}>
                <text fontSize="20" y="7" fontWeight="730" fill={color}>
                  {tag}
                </text>
                {sequence(3).map(k => (
                  <rect
                    key={k}
                    x={24 + 14 * k}
                    y={6 - 8 * (k + 1)}
                    width="10"
                    height={8 * (k + 1)}
                    rx="2"
                    fill={color}
                    opacity={risk > k ? 1 : 0.13}
                  />
                ))}
              </g>
            </g>
          );
        })}
        <text
          x="358"
          y="340"
          fontWeight="685"
          fontSize="15"
          letterSpacing="1.3"
          fill="#5470a4"
          opacity={ease(t, 11.49, 12.35)}
        >
          RISK
        </text>
        <g opacity={select} transform={`translate(547 162) scale(${select})`}>
          <circle r="25" fill="#165af3" stroke="white" strokeWidth="4" />
          <path
            d="M-10 0L-3 7L12 -8"
            fill="none"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="5.5"
          />
        </g>
      </g>
    </>
  );
}

const routePath = 'M255 264C336 264 337 213 424 213S500 155 593 155';

function Route({ t, steps }: { t: number; steps: string[] }) {
  const enter = ease(t, 17.04, 17.64);
  const reveal = ease(t, 17.37, 18.71);
  if (!enter) return null;
  return (
    <g transform={`translate(${62 * (1 - enter)} 0)`} opacity={enter}>
      <rect x="42" y="32" width="57" height="51" rx="15" fill="url(#ds-ink)" />
      <text x="70" y="68" fontSize="31" textAnchor="middle" fill="white" fontWeight="740">
        B
      </text>
      <text x="119" y="67" fontWeight="760" fontSize="25" letterSpacing="2.6" fill="#21487f">
        ROADMAP
      </text>
      <path d="M51 113H498" stroke="#bdd5f8" strokeWidth="2" />
      <path d={routePath} stroke="#abc9f7" strokeWidth="6" fill="none" strokeDasharray="8 8" />
      <path
        d={routePath}
        stroke="url(#ds-path)"
        strokeWidth="7"
        fill="none"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - reveal}
      />
      {steps.map((label, i) => {
        const s = ease(t, 17.08 + i * 0.45, 17.63 + i * 0.45);
        const y = [264, 213, 155][i];
        const x = [255, 424, 593][i];
        const count = [...label].reduce((a, c) => a + (/[^\u0000-\u02ff]/.test(c) ? 1 : 0.57), 0);
        return (
          <g key={i} transform={`translate(${x} ${y + 37 * (1 - s)})`} opacity={s}>
            <circle r={s * 62} fill="#2073fb" opacity=".085" />
            <circle r={s * 46} fill="url(#ds-ink)" stroke="white" strokeWidth="4" />
            <g stroke="white" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              {i === 0 ? (
                <>
                  <circle cx="-4" cy="-4" r="15" />
                  <path d="M8 8L21 21" />
                </>
              ) : i === 1 ? (
                <path d="M-17 -17L18 0L-17 17Z" />
              ) : (
                <path d="M-21 12L-6 -3 3 6 21 -14M6 -14H21V1" />
              )}
            </g>
            <text
              y="93"
              fontSize={Math.min(30, 159 / count)}
              fontWeight="720"
              fill="#153b73"
              textAnchor="middle"
              letterSpacing="-.025em"
            >
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export function Outlook({ t, steps }: { t: number; steps: string[] }) {
  const enter = ease(t, 7.16, 7.84);
  const zoom = ease(t, 9.24, 10.77);
  const room = ease(t, 14.38, 15.79);
  const choice = ease(t, 16.85, 17.46);
  const x = mix(mix(751, 459, zoom), 452, room);
  const y = mix(mix(318, 309, zoom), 222, room) + Math.sin(t * 1.37) * 5 * (1 - room);
  const scale = mix(mix(0.345, 1.075, zoom), 0.843, room) * (0.72 + 0.28 * enter);
  const tilt = mix(-7, -3, zoom) * (1 - room);
  return (
    <>
      <ellipse
        cx={x}
        cy={y + scale * 260}
        rx={389 * scale}
        ry={41 * scale}
        fill="url(#ds-floor)"
        opacity={enter * (1 - room) * 0.74}
      />
      <g
        opacity={enter}
        transform={`translate(${x} ${y}) skewY(${tilt}) scale(${scale}) translate(-370 -220)`}
      >
        <rect x="-5" y="8" width="751" height="444" rx="40" fill="#80a2dd" opacity=".67" />
        <rect x="-3" y="0" width="746" height="445" rx="39" fill="url(#ds-rim)" />
        <rect width="740" height="438" rx="36" fill="url(#ds-glass)" stroke="#fff" strokeWidth="4" />
        {choice < 1 && (
          <g opacity={1 - choice} transform={`translate(${-52 * choice} 0)`}>
            <Prediction t={t} />
          </g>
        )}
        <Route t={t} steps={steps} />
      </g>
      {room > 0 && (
        <g opacity={room} transform={`translate(0 ${33 * (1 - room)})`}>
          <Advisors t={t} />
        </g>
      )}
    </>
  );
}
