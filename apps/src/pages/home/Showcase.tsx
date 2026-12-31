/*
=============================================================================
파일명: Showcase.tsx
경로: apps/src/pages/home/Showcase.tsx
목적: 주요 소개 화면과 자동 재생 및 직접 탐색을 관리함
작성자: AI전략팀
작성일: 2026-12-22
수정일: 2026-12-26
=============================================================================
*/
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { Illustration, IllustrationPaints } from './Illustrations';
import { StudioArt } from './StudioArt';
import { Icon } from './ui';

import type { Messages } from '@/i18n';

const slides = (t: Messages) =>
  [
    {
      scene: 'collect',
      ...t.hero.collect,
      target: '/solutions',
    },
    {
      scene: 'automate',
      ...t.hero.automate,
      target: '/business#automation',
    },
    {
      scene: 'connect',
      ...t.hero.connect,
      target: '/technology',
    },
  ] as const;

export function Showcase({ t, suspended }: { t: Messages; suspended: boolean }) {
  const classic = new URLSearchParams(window.location.search).get('style') === 'classic';
  const entries = slides(t);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [onScreen, setOnScreen] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const hero = useRef<HTMLElement>(null);
  const playing = onScreen && !hidden && !paused && !suspended;
  const slide = entries[index];

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPaused(motion.matches);
    const updateVisibility = () => setHidden(document.hidden);
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    if (hero.current) observer.observe(hero.current);
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  const move = (direction: number) => {
    setIndex((current) => (current + direction + entries.length) % entries.length);
  };

  return (
    <section
      ref={hero}
      className={'showcase showcase-' + slide.scene + (classic ? '' : ' studio')}
      aria-label={t.hero.name}
      aria-roledescription={t.hero.carousel}
      onTouchStart={(event) => {
        const { clientX, clientY } = event.touches[0];
        touch.current = event.touches.length === 1 ? { x: clientX, y: clientY } : null;
      }}
      onTouchEnd={(event) => {
        if (!touch.current) return;
        const { clientX, clientY } = event.changedTouches[0];
        const dx = clientX - touch.current.x;
        if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(clientY - touch.current.y))
          move(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="wrap showcase-inner">
        {classic ? (
          <>
            <IllustrationPaints />
            <div className="scenes" aria-hidden="true">
              {entries.map(({ scene }, i) => (
                <div
                  key={scene}
                  className={index === i ? 'scene active' : 'scene'}
                  data-playing={playing && index === i}
                >
                  <Illustration scene={scene} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <StudioArt index={index} playing={playing} />
        )}
        <div className="showcase-copy" aria-live={paused ? 'polite' : 'off'}>
          <div className="headline" key={index}>
            <h1>
              {slide.title}
              <br />
              <strong>{slide.accent}</strong>
            </h1>
            <p>{slide.detail}</p>
          </div>
          <div
            className="hero-actions"
            onFocus={(event) => {
              if (event.target.matches(':focus-visible')) setPaused(true);
            }}
          >
            <Link className="pill primary start" to={slide.target}>
              {slide.action} <Icon name="right" size={19} />
            </Link>
            <Link className="pill primary outline" to="#use-case">
              {t.hero.example} <Icon name="down" size={19} />
            </Link>
          </div>
        </div>
        <div className="showcase-foot">
          <div className="chapters" role="group" aria-label={t.hero.choose}>
            {entries.map(({ label, scene }, i) => (
              <button key={scene} type="button" onClick={() => setIndex(i)} aria-pressed={index === i}>
                <span>0{i + 1}</span>
                {label}
                <span className="progress" aria-hidden="true">
                  {i === index && (
                    <span
                      style={{ animationPlayState: playing ? 'running' : 'paused' }}
                      onAnimationEnd={() => move(1)}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <div className="controls">
            <button type="button" onClick={() => move(-1)} aria-label={t.hero.previous}>
              <Icon name="previous" size={19} />
            </button>
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? t.hero.play : t.hero.pause}
            >
              <Icon name={paused ? 'play' : 'pause'} size={18} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label={t.hero.next}>
              <Icon name="next" size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
