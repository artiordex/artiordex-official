<!--
=============================================================================
파일명: README.md
경로: README.md
목적: Artiordex 공식 페이지의 예시와 실행 방법을 안내함
작성자: AI전략팀
작성일: 2025-08-06
수정일: 2026-12-20
=============================================================================
-->

# Artiordex

AI로 수집한 자료를 검토하고 근거가 남는 문서로 만드는 과정을 소개하는 공식 사이트임

## 화면

- Kpick으로 원문 수집 → KDQ로 표와 근거 확인 → Kdoc으로 초안 작성
- 제품을 선택하면 쓰임새와 입력 자료, 결과 예시를 표시함
- 공고와 검토 결과는 설명용 예시임 제품 서버나 외부 AI에 요청을 보내지 않음
- 제품 정보는 `apps/src/pages/home/page.tsx`, 로고는 `apps/public/images`에서 관리함

## 로컬 실행

Node.js 22와 pnpm 10.7.0 환경에서 실행함

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## 배포 전 확인

`pnpm build` 후 `pnpm preview`에서 사례와 제품 선택, 모바일 메뉴를 확인함
`main`에 푸시하면 GitHub Actions가 `dist`를 `gh-pages`에 게시함

[개인 페이지](https://artiordex.github.io/) · [GitHub](https://github.com/artiordex) · [문의](mailto:artiordex@gmail.com)
