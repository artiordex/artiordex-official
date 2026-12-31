/*
=============================================================================
파일명: CinemaArt.tsx
경로: apps/src/pages/home/film/CinemaArt.tsx
목적: 실사 영상과 사진 시안에 다국어 자막을 표시하고 마지막 5초에 부엉이 심벌을 완성함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-27
=============================================================================
*/
import { useCallback, useLayoutEffect, useRef, useState } from 'react';

import { ChipFlow, CityFlow } from './CinemaDetails';
import { DustArt } from './DustArt';
import { BrandName, owl } from './Identity';
import { ScreenReport, TabletReport } from './ScreenReport';
import { ease, mix, unit } from './timing';

import type { Messages } from '@/i18n';

type Scene = { t: number; mobile: boolean };
type Camera = [zoom: number, x: number, y: number, portraitX: number];
type Take = { image: string; in: number; out: number; from: Camera; to: Camera };

// 좌표는 원본 이미지의 픽셀 기준이며 세로 화면에서는 컷마다 다른 피사체를 중심에 둠
const takes: Take[] = [
  {
    image: './images/official/cinema/city.webp',
    in: 0,
    out: 3.75,
    from: [1.018, 829, 470, 920],
    to: [1.164, 932, 508, 1112],
  },
  {
    image: './images/official/cinema/chip.webp',
    in: 3.75,
    out: 7.5,
    from: [1.225, 954, 403, 1077],
    to: [1.015, 835, 470, 1121],
  },
  {
    image: './images/official/cinema/screen.webp',
    in: 7.5,
    out: 11.25,
    from: [1.016, 841, 469, 1073],
    to: [1.107, 902, 435, 1073],
  },
  {
    image: './images/official/cinema/tablet-report.webp',
    in: 11.25,
    out: 12.72,
    from: [1.038, 813, 463, 958],
    to: [1.138, 868, 462, 1003],
  },
  {
    image: './images/official/cinema/meeting.webp',
    in: 12.72,
    out: 15,
    from: [1.015, 842, 465, 1112],
    to: [1.095, 889, 442, 1134],
  },
];

function Picture({ index, t, mobile }: { index: number } & Scene) {
  const take = takes[index];
  const local = t - take.in;
  const raw = unit((local + 0.13) / (take.out - take.in + 0.26));
  const travel = 0.65 * raw + 0.35 * ease(raw, 0, 1);
  const [lens, x, y, portraitX] = take.from.map((v, j) => mix(v, take.to[j], travel));
  const zoom = mobile && index === 2 ? 1 + travel * 0.04 : lens;
  const h = 941 / zoom;
  const w = (mobile ? 565 : 1672) / zoom;
  const left = (mobile ? portraitX : x) - w / 2;
  // 세로 화면에서는 펜촉이 카피 위에 머물도록 태블릿의 아래쪽을 기준으로 확대함
  const top = mobile && index === 2 ? (941 - h) * 0.3 : mobile && index === 3 ? 941 - h : y - h / 2;
  // 렌즈 이동과 화면 속 그래프에 같은 좌표계를 적용해 화면을 확대해도 그래프가 고정되도록 함
  const span = index === 4 ? 0.046 : 0.148;
  const opacity = index === 0 ? 1 : ease(local, -span, span);
  const visible = t > take.in - 0.2 && t < take.out + 0.2;
  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`${left} ${top} ${w} ${h}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, opacity: visible ? opacity : 0, overflow: 'hidden' }}
      aria-hidden="true"
    >
      <image href={take.image} width="1672" height="941" />
      {visible && (
        <>
          {index === 0 && <CityFlow t={t} />}
          {index === 1 && <ChipFlow t={local} />}
          {index === 2 && <ScreenReport t={local} mobile={mobile} />}
          {index === 3 && <TabletReport t={local} mobile={mobile} />}
          {index === 4 && (
            <>
              <defs>
                <radialGradient id="cf-window">
                  <stop stopColor="#ffe1ae" stopOpacity=".28" />
                  <stop offset="1" stopColor="#ffdeb0" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse
                cx={1520 - 206 * travel}
                cy="18"
                rx="440"
                ry="327"
                opacity={Math.sin(travel * Math.PI)}
                fill="url(#cf-window)"
              />
            </>
          )}
        </>
      )}
    </svg>
  );
}

const labels = ['DATA', 'AI', 'INSIGHT', 'CONSULTING'];
const liveLabels = ['DATA', 'INTELLIGENCE', 'AUTOMATION', 'CONSULTING'];
function Copy({ t, mobile, lines, live }: { lines: string[]; live: boolean } & Scene) {
  const i = Math.min(3, Math.floor(t / 3.75));
  const time = t - i * 3.75;
  const delay = i === 0 ? 0.5 : 0.03;
  const arrive = ease(time, delay, delay + 0.51);
  const exit = ease(time, 3.31, 3.73);
  const words = lines[i].split('\n');
  const length = Math.max(
    ...words.map(word =>
      [...word].reduce((sum, ch) => sum + (/[^\u0000-\u02ff]/.test(ch) ? 0.95 : ch === ' ' ? 0.26 : 0.55), 0),
    ),
  );
  const font = Math.min(mobile ? 75 : 69, (mobile ? 650 : live ? 485 : i === 2 ? 403 : 485) / length);
  const x = mobile ? -316 : -620;
  const y = mobile ? (i === 3 ? 235 : 146) : -102;
  return (
    <g
      data-headline=""
      opacity={arrive * (1 - exit)}
      transform={`translate(${x} ${y + 27 * (1 - arrive) - 28 * exit})`}
    >
      <path
        d="M2 -9H51"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - arrive}
        strokeWidth="3.6"
        strokeLinecap="round"
        stroke="#7ee2ff"
      />
      <text x="70" fontSize={mobile ? 27 : 21} fontWeight="700" fill="#addefe" letterSpacing="4.4">
        {live ? liveLabels[i] : labels[i]}
      </text>
      {words.map((word, j) => {
        const a = ease(time, delay + 0.09 + j * 0.1, delay + 0.59 + j * 0.1);
        return (
          <text
            key={j}
            y={font * (0.92 + 1.19 * j) + 34 + 36 * (1 - a)}
            fontSize={font}
            fill={j ? '#bef0ff' : 'white'}
            letterSpacing="-.045em"
            fontWeight="725"
            opacity={a}
          >
            {word}
          </text>
        );
      })}
    </g>
  );
}

function Exposure({ mobile, t, live }: Scene & { live: boolean }) {
  const night = ease(t, 14.54, 14.96);
  const flash = live ? 0 : Math.max(...[3.75, 7.5, 11.25].map(c => 1 - ease(Math.abs(t - c), 0, 0.22)));
  return (
    <>
      <defs>
        <linearGradient id="cf-side" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#010d25" stopOpacity=".9" />
          <stop offset=".21" stopColor="#02132f" stopOpacity=".68" />
          <stop offset=".62" stopColor="#021636" stopOpacity=".26" />
          <stop offset="1" stopColor="#041326" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cf-bottom" x2="0" y2="1">
          <stop stopColor="#000b23" stopOpacity="0" />
          <stop offset="1" stopColor="#000d29" stopOpacity=".91" />
        </linearGradient>
        <radialGradient id="cf-end">
          <stop stopColor="#0a327c" />
          <stop offset=".48" stopColor="#061c50" />
          <stop offset="1" stopColor="#030c22" />
        </radialGradient>
      </defs>
      {!mobile && (
        <>
          <rect x="-2520" y="-1650" width="1800" height="3300" fill="#010d25" opacity=".9" />
          <rect
            x="-720"
            y="-1650"
            width={!live && t > 7.3 && t < 11.25 ? 753 : 882}
            height="3300"
            fill="url(#cf-side)"
          />
        </>
      )}
      <rect
        x="-2300"
        y={mobile ? -90 : 188}
        width="4600"
        height={mobile ? 710 : 221}
        fill="url(#cf-bottom)"
        opacity={mobile ? 1 : 0.76}
      />
      <rect
        x="-2300"
        y={mobile ? 620 : 409}
        width="4600"
        height="1640"
        fill="#000d29"
        opacity={mobile ? 0.91 : 0.69}
      />
      {flash > 0 && (
        <rect x="-2300" y="-1490" width="4600" height="2980" fill="#65c6ff" opacity={0.18 * flash} />
      )}
      {night > 0 && (
        <g opacity={night}>
          <rect x="-2300" y="-1670" width="4600" height="3340" fill="#030c22" />
          <ellipse rx={mobile ? 675 : 980} ry={mobile ? 820 : 660} fill="url(#cf-end)" />
        </g>
      )}
    </>
  );
}

type Playback = Scene & { playing: boolean };

function Footage({ t, playing, mobile, onError }: Playback & { onError: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const active = playing && t < 15;
  useLayoutEffect(() => {
    const video = ref.current!;
    if (!active) {
      video.pause();
      return;
    }
    void video.play().catch(error => {
      if (error.name !== 'AbortError') onError();
    });
  }, [active, onError]);
  useLayoutEffect(() => {
    const video = ref.current!;
    // 로고를 표시하는 동안 다음 반복을 준비하고, 일시 정지 중 탐색은 프레임 단위로 맞춤
    const target = t < 15 ? t : 0;
    if (Math.abs(video.currentTime - target) > (active ? 0.18 : 0.001)) video.currentTime = target;
  }, [active, t]);
  // 세로 화면의 중심을 차도, 키보드, 시선, 태블릿과 대화하는 두 사람에 차례로 맞춤
  const consulting = t >= 11.25;
  const focus =
    t < 3.75 ? 54 : t < 152 / 30 ? 67 : t < 7.5 ? 65 : !consulting ? 68 : 78 - 23 * ease(t, 11.8, 14.85);
  const portrait = mobile && t >= 7.5;
  const position = consulting ? 'top' : 'center';
  return (
    <video
      ref={ref}
      src="./videos/official/film-live.mp4"
      aria-hidden="true"
      muted
      playsInline
      preload="auto"
      onError={onError}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: portrait ? (consulting ? '78%' : '87%') : '100%',
        objectFit: 'cover',
        objectPosition: mobile ? String(focus) + '% ' + position : position,
        maskImage: portrait ? 'linear-gradient(black 70%, transparent)' : undefined,
        visibility: t > 0.08 && t < 15 ? 'visible' : 'hidden',
      }}
    />
  );
}

type CinemaProps = Playback & { messages: Messages['film']; live: boolean };
export function CinemaArt({ t, mobile, messages, playing, live }: CinemaProps) {
  const [failed, setFailed] = useState(false);
  const fallback = useCallback(() => setFailed(true), []);
  const useVideo = live && !failed;
  const caption = messages.captions[5];
  const intro = 1 - ease(t, 0.08, 0.67);
  const size = mobile ? 164 : 190;
  // 엔딩의 정지 로고와 같은 구도로 반복을 시작함
  return (
    <>
      {useVideo && mobile && t >= 7.5 && t < 15 && (
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: '#000d29' }} />
      )}
      {useVideo && <Footage t={t} mobile={mobile} playing={playing} onError={fallback} />}
      <DustArt t={t} mobile={mobile} caption={caption} finaleStart={intro === 1 ? undefined : 15} />
      {!useVideo && intro === 1 && <img hidden src={takes[0].image} alt="" />}
      {t < 15 && intro < 1 && (
        <>
          {!useVideo &&
            takes.map((shot, index) => <Picture key={shot.image} t={t} mobile={mobile} index={index} />)}
          <svg
            className="film-art"
            aria-hidden="true"
            data-frame={Math.round(30 * t)}
            viewBox={mobile ? '-380 -630 760 1260' : '-720 -405 1440 810'}
            style={{ position: 'relative' }}
          >
            <Exposure t={t} mobile={mobile} live={live} />
            <Copy
              t={t}
              mobile={mobile}
              live={live}
              lines={live ? messages.liveCaptions : messages.decisionCaptions}
            />
            {intro > 0 && (
              <g opacity={intro}>
                <rect x="-2250" y="-1550" width="4500" height="3100" fill="#f4f8ff" />
                <image
                  href={owl}
                  x={(mobile ? 0 : -241) - size / 2}
                  y={(mobile ? -110 : -24) - size / 2}
                  width={size}
                  height={size}
                />
                <BrandName caption={caption} mobile={mobile} opacity={1} position={1} />
              </g>
            )}
          </svg>
        </>
      )}
    </>
  );
}
