/*
=============================================================================
파일명: site.ts
경로: apps/src/pages/home/site.ts
목적: 상단 메뉴, 개별 페이지와 사업별 솔루션 분류에 쓰는 정보를 관리함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-28
=============================================================================
*/
import { useOutletContext } from 'react-router-dom';

import type { Product } from './catalog';
import type { ProductProps } from './Products';

import type { Messages } from '@/i18n';

export function useSite() {
  return useOutletContext<ProductProps & { suspended: boolean }>();
}

export function businessAreas(t: Messages) {
  return [
    {
      id: 'data',
      ...t.areas.data,
      image: 'collect',
      products: ['kpick', 'kdata', 'kgraph'],
    },
    {
      id: 'quality',
      ...t.areas.quality,
      image: 'automate',
      products: ['kdq', 'kmcp'],
    },
    {
      id: 'automation',
      ...t.areas.automation,
      image: 'connect-front',
      products: ['kdoc', 'kflow', 'kmotion'],
    },
  ] satisfies {
    id: string;
    image: 'collect' | 'automate' | 'connect-front';
    title: string;
    products: Product['id'][];
    description: string;
    example: string;
  }[];
}

export function sitePages(t: Messages) {
  return [
    {
      path: '/company',
      label: t.pages.company,
      description: t.pages.companyIntro,
      links: [
        ['overview', t.pages.overview],
        ['principles', t.pages.principles],
        ['identity', t.pages.identity],
      ],
    },
    {
      path: '/solutions',
      label: t.pages.solutions,
      description: t.pages.solutionsIntro,
      links: [
        ['catalog', t.pages.catalog],
        ['use-case', t.pages.useCase],
      ],
    },
    {
      path: '/business',
      label: t.pages.business,
      description: t.pages.businessIntro,
      links: businessAreas(t).map(area => [area.id, area.title]),
    },
    {
      path: '/technology',
      label: t.pages.technology,
      description: t.pages.technologyIntro,
      links: [
        ['analysis', t.pages.analysis],
        ['verification', t.pages.verification],
        ['agents', t.pages.agents],
      ],
    },
    {
      path: '/insights',
      label: t.insights.title,
      description: t.insights.description,
      links: [
        ['guides', t.pages.guides],
        ['checks', t.insights.checks],
        ['workflows', t.insights.workflows],
      ],
    },
    {
      path: '/news',
      label: t.pages.news,
      description: t.pages.newsIntro,
      links: [['updates', t.pages.updates]],
    },
    {
      path: '/contact',
      label: t.nav.contact,
      description: t.pages.contactIntro,
      links: [
        ['email', t.pages.email],
        ['faq', t.pages.faq],
      ],
    },
  ];
}

export type SitePage = ReturnType<typeof sitePages>[number];
