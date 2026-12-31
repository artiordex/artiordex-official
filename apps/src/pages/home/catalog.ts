/*
=============================================================================
파일명: catalog.ts
경로: apps/src/pages/home/catalog.ts
목적: 공식 사이트에서 사용하는 공개 제품 정보와 작업 예시를 관리함
작성자: AI전략팀
작성일: 2026-12-22
수정일: 2026-12-25
=============================================================================
*/
import type { Messages } from '@/i18n';

export const contactEmail = 'artiordex@gmail.com';

// 첫 세 항목은 주요 제품 노출 순서이며 가상 공고의 수집, 검증, 작성 단계와 대응함
export function getProducts(t: Messages) {
  return [
    {
      id: 'kpick',
      name: 'Kpick',
      ...t.products.kpick,
    },
    {
      id: 'kdq',
      name: 'KDQ',
      ...t.products.kdq,
    },
    {
      id: 'kdoc',
      name: 'Kdoc',
      ...t.products.kdoc,
    },
    {
      id: 'kdata',
      name: 'Kdata',
      ...t.products.kdata,
      input: 'CSV, Excel, JSON',
    },
    {
      id: 'kgraph',
      name: 'Kgraph',
      ...t.products.kgraph,
    },
    {
      id: 'kmcp',
      name: 'KMCP',
      ...t.products.kmcp,
      repository: 'https://github.com/artiordex/mcp-stack',
    },
    {
      id: 'kflow',
      name: 'Kflow',
      ...t.products.kflow,
    },
    {
      id: 'kmotion',
      name: 'Kmotion',
      ...t.products.kmotion,
    },
  ] as const;
}

export type Product = ReturnType<typeof getProducts>[number];
