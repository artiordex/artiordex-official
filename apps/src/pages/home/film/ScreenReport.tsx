/*
=============================================================================
파일명: ScreenReport.tsx
경로: apps/src/pages/home/film/ScreenReport.tsx
목적: 촬영 구도에 맞춰 모니터와 태블릿 표면에 세 가지 가상 시장 전망과 선택 과정을 합성함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-27
=============================================================================
*/
import { ease, sequence } from './timing';

const historic =
  'M0 250 L24 233 40 239 71 217 91 222 116 187 138 197 163 171 178 173 201 201 226 165 248 157 278 172 293 147 316 155 335 117 362 135 387 125 410 96';
const forecasts = [
  { name: 'A', delta: 32, color: '#b59dfc', row: 26, curve: 'M410 96C481 64 513 81 565 54S649 52 701 26' },
  {
    name: 'B',
    delta: 21,
    color: '#67eafa',
    row: 101,
    curve: 'M410 96C467 103 511 79 571 114S641 108 701 101',
  },
  {
    name: 'C',
    delta: 8,
    color: '#6e9cff',
    row: 190,
    curve: 'M410 96C464 154 539 118 586 163S654 158 701 190',
  },
];

// 모니터 유리의 상단 기울기는 왼쪽과 오른쪽의 높이 차이 31px로 맞춤
export function ScreenReport({ t, mobile }: { t: number; mobile: boolean }) {
  const show = ease(t, -0.23, 0.39);
  const fill = ease(t, -0.35, 1.06);
  const scan = ease(t, 0.26, 1.52);
  const picked = ease(t, 2.24, 2.89);
  return (
    <g
      transform={
        mobile ? 'translate(842 229) skewY(-1.85) scale(.535 .73)' : 'translate(615 196) skewY(-1.85)'
      }
      opacity={show}
    >
      <defs>
        <linearGradient id="cf-area" x2="0" y2="1">
          <stop stopColor="#38cfff" stopOpacity=".43" />
          <stop offset="1" stopColor="#297ced" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cf-data" x2="1" y2="0">
          <stop stopColor="#3876ff" />
          <stop offset="1" stopColor="#7be9ff" />
        </linearGradient>
        <clipPath id="cf-progress">
          <rect x="-8" y="-3" width={424 * fill} height="277" />
        </clipPath>
      </defs>
      <g fontWeight="670">
        <path d="M0 10H25" stroke="#6bddff" strokeWidth="5" strokeLinecap="round" />
        <text x="40" y="17" fill="#9edbff" fontSize="18" letterSpacing="3.2">
          MARKET ANALYSIS
        </text>
        <text x="-4" y="91" fill="#eefaff" fontSize="66" fontWeight="665" letterSpacing="-2.2">
          +18.6%
        </text>
        <text x="866" y="19" fill="#abc8eb" textAnchor="end" fontSize="15.5" letterSpacing="2.6">
          SIMULATION
        </text>
        <g transform="translate(0 118)">
          <rect x="410" width="460" height="273" fill="#20467c" opacity=".28" rx="6" />
          {sequence(6).map(i => (
            <path
              key={i}
              d={`M0 ${i * 54}H869`}
              stroke="#92c4fc"
              strokeOpacity={i === 5 ? 0.57 : 0.27}
              strokeWidth={i === 5 ? 1.6 : 1}
            />
          ))}
          {sequence(8).map(i => (
            <path key={i} d={`M${i * 102.5} 0V270`} stroke="#9fceff" strokeOpacity=".13" />
          ))}
          <path d="M410 -27V270" stroke="#d5eaff" strokeWidth="1.8" strokeDasharray="5 6" opacity=".66" />
          <text x="431" y="-17" fontSize="17" letterSpacing="2.4" fill="#91d2ff">
            FORECAST
          </text>
          <g clipPath="url(#cf-progress)">
            <path d={historic + 'V270H0Z'} fill="url(#cf-area)" />
            <path
              d={historic}
              fill="none"
              stroke="url(#cf-data)"
              strokeWidth="5.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [116, 187],
              [226, 165],
              [335, 117],
              [410, 96],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="5.5" fill="#ceffff" stroke="#32baff" strokeWidth="2" />
            ))}
          </g>
          <path
            d={`M${scan * 410} 0v265`}
            stroke="#84eaff"
            opacity={Math.sin(scan * Math.PI) * 0.7}
            strokeWidth="2"
          />
          {forecasts.map(({ name, delta, color, curve, row }, i) => {
            const begin = 0.77 + 0.19 * i;
            const predict = ease(t, begin, begin + 1.11);
            const label = ease(t, begin + 0.71, begin + 1.22);
            const primary = i === 1;
            return (
              <g key={name} opacity={primary ? 1 : 1 - 0.45 * picked}>
                <path
                  d={curve}
                  stroke={color}
                  strokeWidth={primary ? 5.6 : 3.7}
                  fill="none"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - predict}
                />
                <g opacity={label} transform={`translate(701 ${row})`}>
                  <circle r="6" fill={color} strokeWidth="3" stroke="#123870" />
                  <rect
                    x="18"
                    y="-25"
                    width="148"
                    height="50"
                    rx="8"
                    stroke={color}
                    strokeWidth="1.7"
                    fill={color}
                    fillOpacity={primary ? 0.12 + 0.82 * picked : 0.08}
                  />
                  <text
                    x="91"
                    y="10"
                    fontSize="28"
                    textAnchor="middle"
                    fill={primary && picked > 0.55 ? '#051e35' : color}
                    fontWeight="690"
                  >
                    {name} +{delta}%
                  </text>
                  {primary && (
                    <g transform={`translate(-38 4) scale(${picked})`} opacity={picked}>
                      <circle r="20" fill="#53ebf9" stroke="#062d56" strokeWidth="3" />
                      <path
                        d="M-10 0l8 8 13 -16"
                        fill="none"
                        stroke="#092e5c"
                        strokeWidth="4.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  )}
                </g>
              </g>
            );
          })}
          {sequence(4).map(i => (
            <text x={i * 102.5} y="305" key={i} fill="#98b9dc" fontSize="18">
              Q{i + 1}
            </text>
          ))}
        </g>
      </g>
    </g>
  );
}

// 태블릿 유리의 기울기를 따르고 펜과 손에 가려진 부분은 원본을 그대로 보이게 함
export function TabletReport({ t, mobile }: { t: number; mobile: boolean }) {
  const choice = ease(t, 0.12, 0.57);
  const ripple = ease(t, 0.08, 0.87);
  const selected = forecasts[1];
  return (
    <g opacity=".88">
      <defs>
        <clipPath id="cf-tablet">
          <path d="M440 255L1247 138 1322 240 1278 237 1171 271 1158 296 1125 368 1107 413 1115 420 1093 437 1070 470 1076 473 1138 445 1172 483 1251 493 1253 467 1467 520 1503 590 617 741Z" />
        </clipPath>
        <linearGradient id="cf-tablet-area" x2="0" y2="1">
          <stop stopColor="#3d9aff" stopOpacity=".46" />
          <stop offset="1" stopColor="#1274e9" stopOpacity=".02" />
        </linearGradient>
      </defs>
      <g clipPath="url(#cf-tablet)">
        <g transform="matrix(.82 -.123 .29 .68 450 255)" fontWeight="610">
          {!mobile && (
            <>
              <path d="M60 100H917" stroke="#a4c8f1" opacity=".38" />
              <path d="M62 61H86" stroke="#65dbfc" strokeWidth="5" strokeLinecap="round" />
              <text x="102" y="68" fontSize="19" letterSpacing="2.6" fill="#cef0ff">
                MARKET ANALYSIS
              </text>
              <text x="913" y="68" fontSize="16" textAnchor="end" letterSpacing="2" fill="#adcae3">
                SIMULATION
              </text>
              <text x="64" y="172" fill="#b6cce6" fontSize="19" letterSpacing="2.2">
                Q4
              </text>
              <text x="61" y="248" fill="#f2fcff" fontSize="68" letterSpacing="-2">
                +18.6%
              </text>
            </>
          )}
          <text x="380" y="172" fill="#adcbec" fontSize="19" letterSpacing="2.2">
            FORECAST
          </text>
          <text x="378" y="246" fill={selected.color} fontSize="60" opacity={0.68 + 0.32 * choice}>
            {selected.name} +{selected.delta}%
          </text>
          <g transform="translate(68 325) scale(.77 1)">
            {sequence(6).map(i => (
              <path key={i} d={`M0 ${i * 54}H1066`} stroke="#97b3da" strokeOpacity={i === 5 ? 0.52 : 0.24} />
            ))}
            {!mobile &&
              sequence(4).map(i => (
                <text key={i} x={i * 102.5} y="310" fill="#b9d1f1" fontSize="22">
                  Q{i + 1}
                </text>
              ))}
            <path d="M410 -21V270" stroke="#d4e5ff" strokeDasharray="5 6" strokeWidth="1.8" opacity=".69" />
            <path d={historic + 'V270H0Z'} fill="url(#cf-tablet-area)" />
            <path d={historic} stroke="#73bdff" fill="none" strokeWidth="5" strokeLinejoin="round" />
            {forecasts.map(item => (
              <g key={item.name} opacity={item === selected ? 1 : 0.7 - 0.29 * choice}>
                <path
                  d={item.curve}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={item === selected ? 5.6 : 3.2}
                />
                <circle cx="701" cy={item.row} r="6" fill={item.color} />
              </g>
            ))}
          </g>
          {/* B안 끝점을 원본의 펜촉 (1072, 470)에 맞춤 */}
          <g transform="translate(608 426)" stroke={selected.color}>
            <circle r={14 + 45 * ripple} strokeWidth="2.4" fill="none" opacity={Math.sin(Math.PI * ripple)} />
            <circle r={9 + 3 * choice} fill="#f1ffff" strokeWidth="5" />
          </g>
        </g>
      </g>
    </g>
  );
}
