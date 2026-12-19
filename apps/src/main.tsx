/*
=============================================================================
파일명: main.tsx
경로: apps/src/main.tsx
목적: Artiordex 공식 사이트의 React 화면과 브랜드 스타일을 실행함
작성자: AI전략팀
작성일: 2025-11-16
수정일: 2026-12-20
=============================================================================
*/
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@/App";
import "@/styles/official-site.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
