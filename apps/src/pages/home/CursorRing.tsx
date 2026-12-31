/*
=============================================================================
파일명: CursorRing.tsx
경로: apps/src/pages/home/CursorRing.tsx
목적: 마우스를 따라 움직이는 장식용 커서 링을 표시함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-25
=============================================================================
*/
import { useEffect, useRef } from 'react';

export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ref.current!;
    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const hide = () => ring.removeAttribute('data-visible');
    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== 'mouse') return hide();
      const link = event.target instanceof Element && !!event.target.closest('a[href], button:enabled, summary');
      ring.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) scale(${link ? 1.45 : 1})`;
      ring.toggleAttribute('data-link', link);
      ring.toggleAttribute('data-visible', true);
    };
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    enabled.addEventListener('change', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      enabled.removeEventListener('change', hide);
    };
  }, []);

  return <div className="cursor-ring" aria-hidden="true" ref={ref} />;
}
