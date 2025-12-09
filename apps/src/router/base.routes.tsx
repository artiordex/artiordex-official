/**
 * Description : base.routes.ts - 📌 React Router v6 기반 라우트 설정
 * Author : Shiwoo Min
 * Date : 2025-11-17
 */

import type { RouteObject } from "react-router-dom";

import HomePage from "@/pages/home/page";
import MainPage from "@/pages/main"; // 레이아웃

const baseRoutes: RouteObject[] = [
  {
    path: "/",
    element: <MainPage />,  // 모든 페이지의 공통 레이아웃
    children: [
      { index: true, element: <HomePage /> }
    ]
  }
];

export default baseRoutes;
