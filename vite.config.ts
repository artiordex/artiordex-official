/*
=============================================================================
파일명: vite.config.ts
경로: vite.config.ts
목적: apps 진입 화면과 상대경로 정적 빌드를 설정함
작성자: AI전략팀
작성일: 2025-11-16
수정일: 2026-12-20
=============================================================================
*/
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  root: "apps",
  publicDir: "public",
  base: "./",
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    sourcemap: false,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./apps/src"),
    },
  },
});
