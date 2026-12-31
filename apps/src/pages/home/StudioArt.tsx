/*
=============================================================================
파일명: StudioArt.tsx
경로: apps/src/pages/home/StudioArt.tsx
목적: 3D 장면의 지연 로딩과 재생 상태 및 정지 이미지 대체를 관리함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { useEffect, useRef, useState } from 'react';

type Studio = ReturnType<typeof import('./studio').createStudio>;

export function StudioArt({ index, playing }: { index: number; playing: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [studio, setStudio] = useState<Studio>();
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (playing) setStarted(true);
  }, [playing]);
  const [lost, setLost] = useState(false);
  const clock = useRef({ index, time: 0 });
  useEffect(() => {
    if (!started) return;
    let closed = false;
    let instance: Studio | undefined;
    const element = canvas.current!;
    const context = element.getContext('webgl2', { antialias: true, alpha: true });
    if (!context) return;
    const onLoss = () => setLost(true);
    element.addEventListener('webglcontextlost', onLoss);
    import('./studio')
      .then(({ createStudio }) => {
        if (closed) return;
        instance = createStudio(element, context);
        setStudio(instance);
      })
      .catch(() => setLost(true));
    return () => {
      closed = true;
      element.removeEventListener('webglcontextlost', onLoss);
      instance?.dispose();
    };
  }, [started]);
  useEffect(() => {
    if (!studio || lost) return;
    if (clock.current.index !== index) {
      clock.current = { index, time: 0 };
      if (playing && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        canvas.current?.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 550, easing: 'ease-out' },
        );
      }
    }
    let previous = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      if (now - previous >= 32) {
        clock.current.time += Math.min(0.1, (now - previous) / 1000);
        previous = now;
        studio.draw(index, clock.current.time);
      }
      frame = requestAnimationFrame(tick);
    };
    studio.draw(index, clock.current.time);
    if (playing) frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [studio, playing, index, lost]);
  return (
    <div className="scenes studio-art" aria-hidden="true">
      {(!studio || lost) && <img src={`./images/official/studio-${index}.webp`} alt="" />}
      <canvas ref={canvas} width="1120" height="840" hidden={!studio || lost} />
    </div>
  );
}
