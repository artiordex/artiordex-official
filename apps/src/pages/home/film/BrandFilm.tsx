/*
=============================================================================
파일명: BrandFilm.tsx
경로: apps/src/pages/home/film/BrandFilm.tsx
목적: 화면 노출과 사용자 설정에 맞춰 필름을 재생하고 장면 탐색과 전체 화면을 제공함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-27
=============================================================================
*/
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { Icon } from '../ui';

import { CinemaArt } from './CinemaArt';
import { DecisionArt } from './DecisionArt';
import { DustArt } from './DustArt';
import { FilmArt } from './FilmArt';
import { KineticArt } from './KineticArt';
import { OwlArt } from './OwlArt';
import { duration, starts, unit } from './timing';
import './film.css';

import type { Messages } from '@/i18n';

const motion = '(prefers-reduced-motion: reduce)';
const poster = 2.25;
const owlStarts = [0, 3, 6, 13, 18, 22] as const;
const dustStarts = [0, 2.5, 6.5, 11, 17, 22.4] as const;
const dustSamples = [0, 4.1, 8.6, 14.5, 20.7, 24.6] as const;
const decisionStarts = [0, 5, 10, 15, 20] as const;
const decisionSamples = [3.2, 8, 13.7, 18.45, 21.2] as const;
const cinemaStarts = [0, 3.75, 7.5, 11.25, 15] as const;
const cinemaSamples = [2.77, 6.3, 10.44, 13.55, 16.3] as const;
const timecode = (t: number) => '0:' + String(Math.floor(t)).padStart(2, '0');

export default function BrandFilm({
  t,
  suspended,
  kinetic = false,
  owl = false,
  dust = false,
  decision = false,
  cinema = false,
  photoCut = false,
  start = 0,
}: {
  t: Messages;
  suspended: boolean;
  kinetic?: boolean;
  owl?: boolean;
  dust?: boolean;
  decision?: boolean;
  cinema?: boolean;
  photoCut?: boolean;
  start?: number;
}) {
  type Mode = 'kinetic' | 'film' | 'owl' | 'dust' | 'decision' | 'cinema';
  const mode = (Object.entries({ kinetic, cinema, decision, dust, owl }).find(([, active]) => active)?.[0] ??
    'film') as Mode;
  const words = t.film;
  const filmDuration = mode === 'cinema' || kinetic ? 20 : duration;
  const frame = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => matchMedia(motion).matches);
  const initialTime = paused
    ? kinetic
      ? 1.2
      : 0
    : Number.isFinite(start) && start >= 0 && start < filmDuration
      ? start
      : 0;
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [full, setFull] = useState(false);
  const [time, setTime] = useState(initialTime);
  const clock = useRef(initialTime);
  const origin = useRef(0);
  const playing = ready && !paused && !suspended;
  const draw = (value: number) => {
    clock.current = value;
    setTime(value);
  };
  const seek = (value: number) => {
    origin.current = performance.now() - value * 1000;
    draw(value);
  };
  useLayoutEffect(() => {
    const pane = frame.current!;
    const media = matchMedia(motion);
    let visible = false;
    const visibility = () => setReady(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibility();
    });
    const fit = () => setMobile(pane.clientWidth < pane.clientHeight * 1.06);
    const size = new ResizeObserver(fit);
    const preference = () => setPaused(media.matches);
    const resize = () => setFull(document.fullscreenElement === pane);
    fit();
    size.observe(pane);
    observer.observe(pane);
    media.addEventListener('change', preference);
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('fullscreenchange', resize);
    // 개발 도구에서 시간순 진행 없이도 프레임을 정확히 추출할 수 있게 함
    const sample = (event: Event) => {
      const value = (event as CustomEvent<number>).detail;
      if (!Number.isFinite(value) || value < 0 || value >= filmDuration) return;
      setPaused(true);
      draw(value);
    };
    if (import.meta.env.DEV) pane.addEventListener('film-seek', sample);
    return () => {
      size.disconnect();
      observer.disconnect();
      media.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', visibility);
      document.removeEventListener('fullscreenchange', resize);
      pane.removeEventListener('film-seek', sample);
    };
  }, [filmDuration]);
  useEffect(() => {
    if (!playing) return;
    origin.current = performance.now() - clock.current * 1000;
    let previous = -1;
    let raf = 0;
    function tick() {
      // 탐색 직후에는 브라우저가 넘긴 프레임 시각이 탐색 시각보다 빠를 수 있어 같은 시계로 계산함
      const value = (Math.max(0, performance.now() - origin.current) / 1000) % filmDuration;
      const n = Math.floor(value * 30);
      if (n !== previous) {
        draw(n / 30);
        previous = n;
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, filmDuration]);
  const variants = {
    kinetic: {
      title: t.hero.name,
      labels: [0, 2, 4, 6].map((i) => words.kinetic.slice(i, i === 6 ? 9 : i + 2).join(' ')),
      startsAt: [0, 4, 8, 15],
      night: [0, 0],
      sample: (index: number) => [1.2, 7, 12.6, 18.2][index],
      initialFrame: 1.2,
    },
    film: {
      title: words.title,
      labels: words.captions,
      startsAt: starts,
      night: [7.8, 21] as const,
      sample: (index: number) => starts[index] + 2.1,
      initialFrame: poster,
    },
    owl: {
      title: words.owlTitle,
      labels: words.owlChapters,
      startsAt: owlStarts,
      night: [4.25, 21.7] as const,
      sample: (index: number) => [0, 4.28, 10.1, 14.4, 19.4, 24.2][index],
      initialFrame: 0,
    },
    dust: {
      title: words.dustTitle,
      labels: words.dustChapters,
      startsAt: dustStarts,
      night: [10.45, 19.5] as const,
      sample: (index: number) => dustSamples[index],
      initialFrame: 0,
    },
    decision: {
      title: words.decisionTitle,
      labels: words.decisionCaptions,
      startsAt: decisionStarts,
      night: [19.9, 20.6] as const,
      sample: (index: number) => decisionSamples[index],
      initialFrame: 0,
    },
    cinema: {
      title: photoCut ? words.decisionTitle : words.liveTitle,
      labels: photoCut ? words.decisionCaptions : words.liveCaptions,
      startsAt: cinemaStarts,
      night: [0.38, 15.59] as const,
      sample: (index: number) => cinemaSamples[index],
      initialFrame: 0,
    },
  }[mode];
  const startsAt = variants.startsAt;
  const n = startsAt.filter((startAt) => time >= startAt).length - 1;
  const renderArt = () => {
    if (kinetic) return <KineticArt t={time} mobile={mobile} lines={words.kinetic} />;
    if (mode === 'decision') return <DecisionArt t={time} mobile={mobile} messages={words} />;
    if (mode === 'cinema')
      return <CinemaArt t={time} playing={playing} mobile={mobile} messages={words} live={!photoCut} />;
    if (mode === 'dust') return <DustArt t={time} mobile={mobile} caption={words.captions[5]} />;
    if (mode === 'owl') return <OwlArt t={time} mobile={mobile} />;
    return (
      <FilmArt
        t={paused && time === 0 && !import.meta.env.DEV ? variants.initialFrame : time}
        mobile={mobile}
        messages={words}
      />
    );
  };
  const toggle = () => setPaused((value) => !value);
  const enterFullscreen = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await frame.current?.requestFullscreen();
  };
  return (
    <section className={kinetic ? 'film kinetic-hero' : 'film'} aria-label={variants.title}>
      <div
        className="film-frame"
        ref={frame}
        data-night={time >= variants.night[0] && time < variants.night[1]}
      >
        <h1 className="film-transcript">{variants.title}</h1>
        <p className="film-transcript">{variants.labels.join(' ')}</p>
        {renderArt()}
        <div className="film-controls">
          <button type="button" onClick={toggle} aria-label={paused ? words.play : words.pause}>
            <Icon name={paused ? 'play' : 'pause'} size={21} />
          </button>
          <button
            type="button"
            aria-label={words.replay}
            onClick={() => {
              seek(0);
              setPaused(false);
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" />
            </svg>
          </button>
          <span aria-hidden="true">{timecode(time)}</span>
          <div className="film-chapters" role="group" aria-label={words.chapters}>
            {startsAt.map((s, i) => (
              <button
                key={s}
                style={{ flexGrow: (startsAt[i + 1] ?? filmDuration) - s }}
                type="button"
                title={variants.labels[i].replace('\n', ' ')}
                aria-label={variants.labels[i]}
                aria-current={n === i ? 'step' : undefined}
                onClick={() => seek(paused ? variants.sample(i) : s + 0.12)}
              >
                <span>
                  <i
                    style={{
                      transform: `scaleX(${unit((time - s) / ((startsAt[i + 1] ?? filmDuration) - s))})`,
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
          <span aria-hidden="true">{timecode(filmDuration)}</span>
          {document.fullscreenEnabled && (
            <button type="button" aria-label={full ? words.collapse : words.expand} onClick={enterFullscreen}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path
                  d={full ? 'M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5' : 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5'}
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
