/*
=============================================================================
파일명: base.routes.tsx
경로: apps/src/router/base.routes.tsx
목적: 정적 호스팅의 해시 경로에 공식 홈페이지와 하위 메뉴를 연결함
작성자: AI전략팀
작성일: 2025-11-17
수정일: 2026-12-25
=============================================================================
*/
import { Navigate, type RouteObject } from 'react-router-dom';

import { BusinessPage, CompanyPage, TechnologyPage } from '@/pages/home/Company';
import { ContactPage } from '@/pages/home/Contact';
import { ArticlePage, InsightsPage, NewsPage } from '@/pages/home/News';
import HomePage from '@/pages/home/page';
import { SolutionsPage } from '@/pages/home/Products';
import MainPage from '@/pages/main';

const baseRoutes: RouteObject[] = [
  {
    path: '/',
    element: <MainPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'company', element: <CompanyPage /> },
      { path: 'business', element: <BusinessPage /> },
      { path: 'solutions', element: <SolutionsPage /> },
      { path: 'technology', element: <TechnologyPage /> },
      { path: 'insights', element: <InsightsPage /> },
      { path: 'insights/:slug', element: <ArticlePage section="insights" /> },
      { path: 'news/grant', element: <Navigate replace to="/insights/grant" /> },
      { path: 'news', element: <NewsPage /> },
      { path: 'news/:slug', element: <ArticlePage section="news" /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
];

export default baseRoutes;
