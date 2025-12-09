/**
 * Description : vite.config.ts - 📌 Vite 빌드 & 개발 환경 설정
 * Author : Shiwoo Min
 * Date : 2025-11-17
 * 2025-12-09 - GitHub Pages (User Page) 배포 경로 설정 완료
 */

import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => {
  // command가 'serve'면 개발, 'build'면 프로덕션
  const isDev = command === 'serve';

  return {
    // React 플러그인
    plugins: [react()],

    // 프로젝트 루트를 apps 폴더로 지정
    root: 'apps',

    // 공용 정적 파일 위치
    publicDir: 'public',

    /**
     * GitHub Pages(User Page) 사용 시 base는 항상 '/' 이어야 함
     * - 주소: https://artiordex.github.io/
     */
    base: '/',

    // 개발 서버
    server: {
      port: 5173,
      open: true,
    },

    // 빌드 설정 (dist로 출력)
    build: {
      outDir: '../dist',
      emptyOutDir: true,
      sourcemap: false,
    },

    // 절대 경로 alias
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './apps/src'),
      },
    },
  };
});
