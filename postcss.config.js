/**
 * Description : postcss.config.js - 📌 Tailwind & Autoprefixer PostCSS 파이프라인에 연결 설정 파일
 * Author : Shiwoo Min
 * Date : 2025-11-17
 * 2025-12-09 - PostCSS Import 플러그인 추가
 */
import postcssImport from "postcss-import";

export default {
  plugins: {
    "postcss-import": postcssImport(),
    tailwindcss: {},
    autoprefixer: {},
  },
};
