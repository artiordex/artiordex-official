/*
=============================================================================
파일명: ui.tsx
경로: apps/src/pages/home/ui.tsx
목적: 공식 사이트의 브랜드와 탐색 아이콘을 표시함
작성자: AI전략팀
작성일: 2026-12-22
수정일: 2026-12-26
=============================================================================
*/
import { Link } from 'react-router-dom';

import type { Product } from './catalog';

const symbols = {
  home: <path d="m2 10 10-8 10 8v11h-7v-7H9v7H2Z" />,
  right: <path d="M4 12h16m-7-7 7 7-7 7" />,
  diagonal: <path d="M5 19 19 5M6 5h13v13" />,
  down: <path d="M12 3v18m-7-7 7 7 7-7" />,
  up: <path d="M12 21V3m-7 7 7-7 7 7" />,
  chevron: <path d="m5 9 7 7 7-7" />,
  previous: <path d="m15 5-7 7 7 7" />,
  next: <path d="m9 5 7 7-7 7" />,
  pause: <path d="M8.5 5v14m7-14v14" strokeWidth="3.2" strokeLinecap="butt" />,
  play: <path d="M6 4v16l14-8z" fill="currentColor" stroke="none" />,
  chat: (
    <>
      <path d="M5 18.5A8 8 0 0 1 2.5 13v-2a8 8 0 0 1 8-8h3a8 8 0 0 1 8 8v1a8 8 0 0 1-8 8H10l-6 2 1-3.5Z" />
      <path d="M8 10h8m-8 4h5" />
    </>
  ),
  layers: <path d="m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="4.5" ry="10" />
      <path d="M2 12h20" />
    </>
  ),
  menu: <path d="M2 5h20M2 12h20M2 19h20" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  plus: <path d="M12 4v16M4 12h16" />,
  minus: <path d="M4 12h16" />,
  check: <path d="m3 12 6 6L21 6" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="2" />
      <path d="M15 5v-.5A1.5 1.5 0 0 0 13.5 3h-9A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H5" />
    </>
  ),
  file: (
    <>
      <path d="M4 2h10l6 6v14H4zM14 2v6h6M8 13h8M8 17h6" />
    </>
  ),
};

export function Icon({ name, size = 20 }: { name: keyof typeof symbols; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {symbols[name]}
    </svg>
  );
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="brand" onClick={onClick} aria-label="Artiordex">
      <img src="./images/artiordex-owl.svg" alt="" width="36" height="36" />
      Artiordex
    </Link>
  );
}

export function ProductMark({ product }: { product: Product }) {
  return (
    <img
      src={`./images/products/${product.id}.${product.id === 'kdata' ? 'png' : 'svg'}`}
      alt=""
      width="36"
      height="36"
    />
  );
}
