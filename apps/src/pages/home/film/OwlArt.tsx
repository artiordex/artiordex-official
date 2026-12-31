/*
=============================================================================
파일명: OwlArt.tsx
경로: apps/src/pages/home/film/OwlArt.tsx
목적: 25초 동안 부엉이 로고에서 출발해 데이터 지형을 비행한 뒤 원래 로고로 돌아오는 모션을 표시함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { pose, wingTip, windowAt } from './flight';
import { NightSky, Weather } from './NightSky';
import { OwlMark, Plumage } from './OwlMark';
import { ease, mix, noise, sequence, turn } from './timing';

type Scene = { t: number; mobile: boolean };

// 앞선 날개 끝 좌표를 원근에 따라 소실점으로 보내 빛의 잔상을 그림
function Wake({ t, mobile }: Scene) {
  const dive = windowAt(t, 5.4, 7.2, 13.3, 15.6);
  const opacity = windowAt(t, 3.68, 4.9, 19.73, 21.3);
  if (!opacity) return null;
  return (
    <g opacity={opacity}>
      {[-1, 1].map(side => {
        const tip = wingTip(t, side, mobile);
        const history = sequence(38).map(i => {
          const f = i / 37;
          const p = wingTip(t - f * (1.1 + 0.4 * dive), side, mobile);
          const decay = f * (0.47 + 0.42 * dive);
          const x = mix(p.x, 0, decay);
          const y = mix(p.y, dive * -71 + 355 * (1 - dive), decay);
          return { x, y, f };
        });
        return (
          <g key={side}>
            {sequence(5).map(j => {
              const path = history
                .map(({ x, y, f }, i) => {
                  const bend = (j - 2) * f;
                  return (
                    (i ? 'L' : 'M') +
                    (x + side * bend * 51).toFixed(1) +
                    ' ' +
                    (y + bend * 22 + Math.sin(f * 6.35 + j * 0.6 - t * 3.1) * 12 * f).toFixed(1)
                  );
                })
                .join('');
              return (
                <path
                  key={j}
                  d={path}
                  pathLength="1"
                  strokeLinecap="round"
                  strokeDasharray={j % 2 ? '0.007 0.021' : '1'}
                  strokeDashoffset={j % 2 ? -t * 0.49 : 0}
                  fill="none"
                  stroke={j === 2 ? '#9ffaff' : '#318aff'}
                  opacity={j === 2 ? 0.7 : 0.58}
                  strokeWidth={j === 2 ? 2.2 : 1.4}
                />
              );
            })}
            {history.map(({ x, y, f }, i) => (
              <circle
                key={i}
                cx={x + f * 43 * Math.cos(i * 4.5 + t * 2)}
                cy={y + f * 73 * Math.sin(i * 1.4 + t * 3.4)}
                r={noise(i) * 3.6 + 0.6}
                opacity={1 - f}
                fill="#91f7ff"
              />
            ))}
            <use href="#fl-star" transform={`translate(${tip.x} ${tip.y}) scale(1.65)`} />
          </g>
        );
      })}
    </g>
  );
}

function Weave({ t, mobile }: Scene) {
  const open = ease(t, 12.7, 17.2);
  const end = ease(t, 19.52, 21.55);
  const opacity = windowAt(t, 12.14, 14, 20.63, 21.57);
  if (!opacity) return null;
  const radius = (mobile ? 307 : 425) * (1 - 0.85 * end);
  const rings = sequence(4).map(i =>
    sequence(24).map(j => {
      const k = i * 24 + j;
      const a = turn * (j / 24 + 0.03 * i) + 0.18 * t + 0.06 * Math.sin(k * 11);
      const move = ease(t, 12.1 + noise(k) * 2.9, 16.75 + noise(k) * 1.27);
      const r = radius * (0.57 + i * 0.26 + 0.16 * Math.cos(5 * a + 1.3 * i + t * 0.76));
      const x = mix((noise(k + 17) - 0.5) * (mobile ? 842 : 1830), Math.cos(a) * r, move);
      const y = mix(
        660 + Math.sin(k) * 240 - (t - 13) * 327,
        Math.sin(a) * r * (mobile ? 1.32 : 0.69) + 52 * Math.sin(2 * a + t + i) * (1 - end),
        move,
      );
      return { x, y };
    }),
  );
  return (
    <g opacity={opacity}>
      {rings.map((points, i) => (
        <g key={i}>
          {points.map(({ x, y }, j) => {
            const other = points[(j + 1) % points.length];
            const adjacent = rings[i + 1]?.[j];
            const lit = 0.5 + 0.5 * Math.cos(t * 2.1 + j * 1.09 + i * 0.91);
            return (
              <g key={j}>
                <path
                  d={`M${x} ${y}L${other.x} ${other.y}${adjacent ? `L${adjacent.x} ${adjacent.y}Z` : ''}`}
                  fill="#148eff"
                  fillOpacity={lit ** 3 * 0.075 * open}
                  stroke="#40b5ff"
                  strokeOpacity={(lit * 0.39 + 0.15) * open}
                  strokeWidth=".95"
                />
                <circle cx={x} cy={y} r={1 + lit * 2.95} fill="#7aefff" />
                {j % 3 === 0 && (
                  <use href="#fl-star" transform={`translate(${x} ${y}) scale(${0.25 + 0.65 * lit})`} />
                )}
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

function Pulse({ t }: { t: number }) {
  const start = windowAt(t, 2.34, 3.31, 4.62, 6.17);
  const end = windowAt(t, 19.04, 20.01, 21.29, 22.26);
  if (!(start + end)) return null;
  return (
    <g opacity={start + end}>
      {sequence(5).map(i => {
        const p = start
          ? ease(t, 2.39 + 0.29 * i, 4.6 + 0.36 * i)
          : 1 - ease(t, 19.03 + i * 0.25, 21.53 + i * 0.17);
        const r = 110 + 1013 * p;
        return (
          <ellipse
            key={i}
            cy={start ? 114 : 23}
            rx={r}
            ry={r * (start ? 0.24 : 0.9)}
            stroke={i === 0 ? '#fff' : '#56d7ff'}
            strokeWidth="1.5"
            opacity={Math.sin(p * Math.PI) * 0.72}
            fill="none"
          />
        );
      })}
    </g>
  );
}

function Wordmark({ t, mobile }: Scene) {
  const release = windowAt(t, 1.51, 2.56, 22.74, 23.5);
  if (release === 1) return null;
  return (
    <g transform={`scale(${mobile ? 0.78 : 1})`} opacity={1 - release}>
      <text
        x={99 + 55 * release}
        y={33 + 16 * release}
        fill="#071b40"
        fontWeight="760"
        fontSize="122"
        textAnchor="middle"
        letterSpacing={-6.3 + release * 2.6}
      >
        Artiordex
      </text>
    </g>
  );
}

export function OwlArt({ t, mobile }: Scene) {
  const body = pose(t, mobile);
  return (
    <svg
      className="film-art"
      viewBox={mobile ? '-380 -630 760 1260' : '-720 -405 1440 810'}
      aria-hidden="true"
    >
      <Weather />
      <Plumage />
      <NightSky t={t} mobile={mobile} />
      <Pulse t={t} />
      <Weave t={t} mobile={mobile} />
      <ellipse cx={body.x} cy={body.y} rx="430" ry="286" fill="url(#fl-haze)" opacity={body.spread * 0.7} />
      <Wake t={t} mobile={mobile} />
      <Wordmark t={t} mobile={mobile} />
      <OwlMark t={t} body={body} />
    </svg>
  );
}
