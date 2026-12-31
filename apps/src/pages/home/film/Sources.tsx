/*
=============================================================================
파일명: Sources.tsx
경로: apps/src/pages/home/film/Sources.tsx
목적: 떠 있는 원본 문서를 수집한 뒤 유리 레이어로 정렬하고 검증 장면으로 진입함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { ease, mix, noise, sequence, turn, unit } from './timing';

const files = [
  [-215, -141, -17, 0.57],
  [195, -142, 17, 0.67],
  [-171, 150, 12, 0.58],
  [194, 131, -14, 0.52],
  [0, -12, -6, 1.16],
];

function Source({ index }: { index: number }) {
  return (
    <g filter="url(#bf-shadow)">
      <use href="#bf-sheet" />
      {index === 4 ? (
        <use href="#bf-chart" />
      ) : index % 3 === 0 ? (
        <use href="#bf-bars" />
      ) : index % 3 === 1 ? (
        <g transform="translate(0 17) rotate(-80)" strokeWidth="25" fill="none">
          <circle r="38" stroke="#9accff" />
          <circle r="38" stroke="#225aff" strokeDasharray="145 100" />
        </g>
      ) : (
        <g fill="#93b5ec">
          {sequence(4).map(i => (
            <g key={i} transform={`translate(-76 ${i * 22 - 14})`}>
              <rect width="12" height="12" rx="2" fill="#2961ff" />
              <rect x="23" y="3" width={i === 2 ? 83 : 122} height="6" rx="3" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

function Layer({ index, t }: { index: number; t: number }) {
  const [left, top, angle, size] = files[index];
  const enter = ease(t, 0.05 + index * 0.08, 0.9 + index * 0.13);
  const gather = ease(t, 3.25 + index * 0.15, 4.69 + index * 0.14);
  const compress = ease(t, 6.55, 7.95);
  const x = mix(left + Math.sin(t * 1.22 + index * 3) * 17, 0, gather);
  const y = mix(
    top + Math.cos(t * 1.44 + index) * 14,
    (2 - index) * (76 + Math.sin(t * 2) * 5 + compress * 65),
    gather,
  );
  const facing = angle + Math.sin(t + index) * 6;
  const rot = mix(facing, 45 + (t - 5) * 8, gather);
  const fill = index === 1 ? 'url(#bf-cobalt)' : 'url(#bf-glass)';
  return (
    <g opacity={enter} transform={`translate(${x} ${y + (1 - enter) * 80}) scale(${mix(0.4, 1, enter)})`}>
      <g transform={`scale(1 ${mix(1, 0.45 - 0.3 * compress, gather)}) rotate(${rot})`}>
        {gather < 1 && (
          <g transform={`scale(${size})`} opacity={1 - ease(gather, 0.17, 0.86)}>
            <Source index={index} />
          </g>
        )}
        {gather > 0 && (
          <g
            opacity={ease(gather, 0.2, 0.85)}
            transform={`scale(${mix(0.55, 1, gather)} ${mix(0.75, 1, gather)})`}
          >
            <rect
              x="-172"
              y="-172"
              width="368"
              height="368"
              rx="31"
              fill={index === 1 ? 'url(#bf-edge)' : '#4175e4'}
              opacity={index === 1 ? 1 : 0.3}
            />
            <rect
              x="-184"
              y="-184"
              width="368"
              height="368"
              rx="31"
              fill={fill}
              stroke="#f7fcff"
              strokeWidth="3.4"
            />
            <rect
              x="-166"
              y="-166"
              width="332"
              height="332"
              rx="18"
              fill="url(#bf-grid)"
              stroke="#e6faff"
              strokeWidth="1.8"
              opacity=".76"
            />
            <path d="M-145 -145h40m-40 0v40M145 145h-40m40 0v-40" stroke="#fff" strokeWidth="5" fill="none" />
            {index === 4 && (
              <g fill="none" stroke="white" strokeWidth="3">
                <circle r="78" strokeDasharray="3 7" />
                <circle r="63" />
                <circle r="39" fill="#0a4dff" />
              </g>
            )}
          </g>
        )}
      </g>
    </g>
  );
}

export function Sources({ t }: { t: number }) {
  const push = ease(t, 6.75, 8.18);
  const gather = ease(t, 3.2, 5.14);
  const drop = ease(t, 5.16, 6.52);
  const swirl = turn * ease(t, 0.01, 5.16);
  const phase = 2.65 + swirl * 1.845;
  const head = (at: number) => {
    const a = phase - at;
    const radius = mix(290, 0, drop);
    return [radius * Math.cos(a), radius * 0.83 * Math.sin(a) - drop * 152 + gather * 30 * Math.cos(a)];
  };
  const [x, y] = head(0);
  const ribbon = sequence(50)
    .map(i => head((49 - i) * 0.046 * unit(t * 1.5)).join(','))
    .join(' ');
  return (
    <g transform={`scale(${1 + push * 3}) translate(0 ${push * 55})`} opacity={1 - ease(t, 7.62, 8.18)}>
      <g transform={`rotate(${t * 5 - 16}) scale(1 ${1 - 0.45 * gather})`} opacity={0.7 * ease(t, 0.2, 0.9)}>
        {[270, 306, 358].map((r, i) => (
          <ellipse
            key={r}
            rx={r}
            ry={r * 0.84}
            fill="none"
            stroke="#5896fa"
            strokeWidth={i === 1 ? 2 : 1}
            strokeOpacity={i === 1 ? 0.51 : 0.28}
            strokeDasharray={i === 1 ? '2 8' : undefined}
          />
        ))}
      </g>
      {sequence(48).map(i => {
        const a = noise(i) * turn + t * 0.17;
        const r = 230 + noise(i + 110) * 150;
        const fall = (noise(i + 210) + t * 0.52) % 1;
        return (
          <circle
            key={i}
            cx={mix(Math.cos(a) * r, 240 * noise(i + 50) - 120, gather)}
            cy={mix(Math.sin(a) * r * 0.91, -340 + fall * 500, gather)}
            r={noise(i + 7) * 4 + 1.1}
            fill={i % 3 === 0 ? '#fff' : '#2761fd'}
            opacity={ease(t, 0.03, 0.58) * (0.27 + noise(i) * 0.7)}
          />
        );
      })}
      {t < 4.8 &&
        files.slice(0, 4).map(([px, py], i) => {
          const link = ease(t, 1.44 + i * 0.33, 2.2 + i * 0.33);
          const tail = ease(t, 3.18 + i * 0.15, 3.91 + i * 0.15);
          return (
            <g key={i} opacity={1 - tail}>
              <path
                d={`M${px} ${py} Q${px * 0.69} ${py * 0.1} 0 0`}
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - link}
                fill="none"
                stroke="#457bff"
                strokeWidth="3"
              />
              {sequence(9).map(j => (
                <circle
                  key={j}
                  cx={px + ((j % 3) - 1) * 31 * (1 - link)}
                  cy={py + (Math.floor(j / 3) - 1) * 31 * (1 - link)}
                  r={4}
                  fill="#5197ff"
                  opacity={1 - link}
                />
              ))}
            </g>
          );
        })}
      {files.map((_, i) => (
        <Layer key={i} index={i} t={t} />
      ))}
      <g opacity={1 - ease(t, 6.6, 7.6)}>
        <polyline
          points={ribbon}
          stroke="url(#bf-flow)"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
        <use href="#bf-point" transform={`translate(${x} ${y}) scale(${1 + drop * 0.45})`} />
        {[0, 0.3, 0.6].map(n => (
          <ellipse
            key={n}
            cx="0"
            cy="-152"
            rx={40 + 180 * ease(t, 5.98 + n, 7 + n)}
            ry={18 + 82 * ease(t, 5.98 + n, 7 + n)}
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            opacity={ease(t, 5.98 + n, 6.34 + n) * (1 - ease(t, 6.33 + n, 7 + n))}
          />
        ))}
      </g>
    </g>
  );
}
