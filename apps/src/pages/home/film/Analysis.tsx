/*
=============================================================================
파일명: Analysis.tsx
경로: apps/src/pages/home/film/Analysis.tsx
목적: 스캔한 데이터의 차이, 원문 대조, 자동화와 보고서 출력을 같은 축에서 연결함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { gearOutline } from '../gearOutline';
import { ease, mix, sequence, turn } from './timing';

const gears = [14, 9].map(teeth => ({ teeth, outline: gearOutline(teeth) }));

function Verification({ t }: { t: number }) {
  const scan = ease(t, 8.0, 9.98);
  const checked = ease(t, 10.12, 10.85);
  const finish = ease(t, 10.66, 11.62);
  const x = -282 + scan * 564;
  const chart = [50, 16, 32, -21, 4, -25, -42, 1, -50, -68, -28, -75, -38];
  const trace = (diff: number) =>
    chart.map((h, i) => `${(i - 6) * 41},${h + (i === 8 ? diff : i === 9 ? diff / 2 : 0)}`).join(' ');
  return (
    <g>
      <g opacity={1 - finish} transform={`scale(${mix(1, 0.65, finish)})`}>
        <rect
          x="-276"
          y="-188"
          width="552"
          height="376"
          rx="34"
          fill="url(#bf-night)"
          stroke="#8ac5ff"
          strokeOpacity=".55"
          strokeWidth="1.6"
        />
        <path d="M-276 -120H276M-276 107H276" stroke="#638ada" strokeOpacity=".6" />
        {sequence(3).map(i => (
          <circle key={i} cx={-238 + i * 20} cy="-154" r="5" fill={i === 0 ? '#42eaff' : '#4973bc'} />
        ))}
        <g stroke="#addcff" strokeWidth="3">
          {sequence(21).map(i => (
            <path key={i} d={`M${110 + i * 6} -163v${i % 3 === 0 ? 21 : 14}`} opacity=".7" />
          ))}
        </g>
        <rect x="-246" y="-100" width="492" height="196" fill="url(#bf-grid)" opacity=".43" />
        <polyline
          points={trace(0)}
          fill="none"
          stroke="#6395ff"
          strokeWidth="4"
          strokeDasharray="7 7"
          strokeLinejoin="round"
        />
        <polyline
          points={trace((1 - checked) * 88)}
          fill="none"
          stroke="#76eeff"
          strokeWidth="5"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - scan}
        />
        <g opacity={ease(t, 9.1, 9.72)}>
          <circle cx="82" cy="-50" r="10" fill="#214bba" stroke="#b8dfff" strokeWidth="3" />
          <circle cx="82" cy={38 - checked * 88} r="9" fill={checked > 0.8 ? '#56fbd3' : '#ffbe66'} />
          <circle
            cx="82"
            cy={38 - checked * 88}
            r={20 + 15 * checked}
            fill="none"
            stroke={checked > 0.8 ? '#56fbd3' : '#ffbe66'}
            strokeWidth="2"
          />
        </g>
        <g transform="translate(-243 131)">
          <path
            d="M0 0H22L31 9V34H0ZM22 0V9H31M7 17H24M7 24H19"
            fill="none"
            stroke="#9dccff"
            strokeWidth="2.4"
          />
          <path d="M55 10H145M55 25H113" stroke="#6084c9" strokeWidth="6" strokeLinecap="round" />
          <path d="M165 17H294" stroke="#78baff" strokeDasharray="3 6" strokeWidth="2" />
          <path d="M310 10H402M310 25H372" stroke="#6084c9" strokeWidth="6" strokeLinecap="round" />
          <circle cx="463" cy="17" r="19" stroke="#6be5f7" fill="#19447a" />
          <path
            d="M454 17l6 6 12-13"
            stroke="#77ffe7"
            strokeWidth="3"
            fill="none"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - checked}
          />
        </g>
        <g transform={`translate(${x} 0)`} opacity={Math.sin(Math.PI * scan)}>
          <rect x="-98" y="-207" width="98" height="414" fill="url(#bf-sheen)" opacity=".4" />
          <path d="M0 -218V218" stroke="#89f5ff" strokeWidth="3" />
          <use href="#bf-signal" y="-218" />
          <use href="#bf-signal" y="218" />
        </g>
      </g>
      <g
        opacity={ease(t, 10.65, 11.05) * (1 - ease(t, 11.83, 12.58))}
        transform={`scale(${0.32 + 0.68 * finish})`}
      >
        <circle r="136" fill="#1348f3" stroke="#61caff" strokeWidth="3" />
        <path
          d="M-63 0l43 43 89-94"
          fill="none"
          stroke="#fff"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1"
          pathLength="1"
          strokeDashoffset={1 - finish}
        />
      </g>
    </g>
  );
}

function Mechanism({ t }: { t: number }) {
  const build = ease(t, 11.6, 12.96);
  const out = ease(t, 14.18, 15.94);
  const spin = (t - 11.8) * 18;
  const flow = ease(t, 12, 14.6);
  return (
    <g>
      <defs>
        {gears.map(({ teeth, outline }) => (
          <path key={teeth} id={'bf-gear-' + teeth} d={outline} fillRule="evenodd" />
        ))}
      </defs>
      {sequence(7).map(i => (
        <path
          key={i}
          d={`M-760 ${(i - 3) * 60 + 180} H${-395 - i * 14} Q${-345 - i * 14} ${(i - 3) * 60 + 180} -300 ${i * 25} T-90 35 Q105 70 151 51 T318 36`}
          fill="none"
          stroke={i === 3 ? '#9af3ff' : '#5fa4ff'}
          strokeWidth={i === 3 ? 4 : 1.65}
          strokeOpacity={i === 3 ? 1 : 0.48}
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - flow}
        />
      ))}
      <g
        opacity={build}
        transform={`translate(${-65 * build - 80 * out} ${46 * build}) scale(${(1 - 0.37 * out) * 2.42}) rotate(-40)`}
      >
        {gears.map(({ teeth }, i) => {
          const rot = i === 0 ? spin : (-spin * 14) / 9;
          const href = '#bf-gear-' + teeth;
          return (
            <g key={teeth} transform={`translate(${i * (104 + 94 * (1 - build))} 0)`}>
              {[6, 4, 2, 0].map(h => (
                <use
                  href={href}
                  key={h}
                  transform={`translate(${-h * 0.57} ${h}) rotate(${rot})`}
                  fill={i ? (h ? 'url(#bf-rim)' : 'url(#bf-steel)') : h ? 'url(#bf-edge)' : 'url(#bf-cobalt)'}
                  stroke={h ? 'none' : '#c7ebff'}
                  strokeWidth=".6"
                />
              ))}
              <g transform={`rotate(${rot})`} fill="none" stroke={i ? '#5473a5' : '#a8d8ff'}>
                <circle r={teeth * 2.32} strokeWidth=".56" />
                <circle r={teeth * 2.58} strokeWidth="1.1" />
                <circle r={teeth * 3.1} strokeDasharray=".54 2.6" strokeWidth="2.4" />
              </g>
            </g>
          );
        })}
      </g>
      <g
        transform={`translate(${mix(-35, 192, out)} 48) rotate(${mix(-15, 4, out)}) scale(${0.8 + out * 0.23})`}
        opacity={out}
      >
        <use href="#bf-report" />
        <g transform="translate(78 104)" opacity={ease(t, 15.5, 15.88)}>
          <circle r="40" fill="#33d6cb" stroke="white" strokeWidth="4" />
          <path
            d="M-18 0l12 12 24-26"
            stroke="white"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - ease(t, 15.75, 16.19)}
          />
        </g>
      </g>
    </g>
  );
}

export function Analysis({ t }: { t: number }) {
  const enter = ease(t, 7.7, 8.6);
  const exit = ease(t, 16.23, 17.44);
  const angle = (turn * (t - 8)) / 6;
  return (
    <g transform={`scale(${(1 + 0.36 * (1 - enter)) * (1 - 0.8 * exit)})`} opacity={enter * (1 - exit)}>
      <use href="#bf-halo" color="#4589ff" opacity=".55" transform={`rotate(${t * 5}) scale(1.19)`} />
      <circle r="345" stroke="#679afe" strokeOpacity=".29" fill="none" />
      <use href="#bf-signal" x={322 * Math.cos(angle)} y={322 * Math.sin(angle)} />
      {t < 12.58 && <Verification t={t} />}
      {t > 11.6 && <Mechanism t={t} />}
    </g>
  );
}
