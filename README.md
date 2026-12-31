<!--
=============================================================================
파일명: README.md
경로: README.md
목적: 아티올덱스 공식 사이트의 구성, 실행 방법과 검증 기준을 안내함
작성자: AI전략팀
작성일: 2025-08-06
수정일: 2026-12-28
=============================================================================
-->

# Artiordex

아티올덱스의 AI 소프트웨어와 활용 사례를 한국어, 영어, 일본어, 독일어, 스페인어, 중국어 간체로 제공하는 공식 사이트임

## 화면

- 기본 주소 `/#/`는 20초 SVG 모션그래픽, `/?style=studio#/`는 기존 3D 시안이며 `/?style=classic#/`는 기존 인물 일러스트, `/?style=film#/`은 25초 SVG 브랜드 필름 시안임
- `/?style=owl#/`에서는 부엉이 심벌이 날개를 펼쳐 데이터 지형 위를 날고 원래 로고로 돌아오는 25초 SVG 시안을 확인할 수 있음
- `/?style=dust#/`에서는 부엉이 심벌이 입자로 흩어졌다가 다시 모이는 25초 시안을 볼 수 있음 `/?style=dust&start=17#/`은 입자가 모이는 구간부터 재생함 동작 줄이기를 설정하면 첫 화면에서 일시 정지함
- `/?style=decision#/`은 시장 정보 수집, AI 분석, 전망 비교, 고객과의 전략 수립을 차례로 보여주는 25초 시안임 지표와 시나리오 수치는 연출용 예시이며 입자가 부엉이로 모이는 장면은 마지막 5초에만 사용함
- `/?style=cinema#/`은 실사 영상으로 Data → Intelligence → Automation → Consulting을 보여주고 마지막 5초에 입자가 부엉이 심벌로 모이는 20초 시안임 이전 사진 시안은 `/?style=cinema&cut=photo#/`에서 확인함
- 필름은 음성 없이 초당 30프레임으로 반복 재생함 장면 선택, 일시 정지, 다시 재생, 지원 브라우저의 전체 화면을 제공함
- `StudioArt.tsx`에서 재생 시 `studio.ts`를 불러옴 WebGL 2를 사용할 수 없거나 재생 전이면 같은 장면의 `studio-0.webp`부터 `studio-2.webp`까지의 정지 화면을 사용함
- 3D와 인물 일러스트의 첫 화면은 데이터 수집, 업무 자동화, 도구 연결을 10초씩 보여줌 화면을 벗어나거나 상세 창이 열리면 자동 재생을 멈춤 동작 줄이기 설정 시 정지 이미지로 시작함
- 마우스를 따라 파란 링이 움직이며 링크와 버튼 위에서 커짐 터치 환경과 동작 줄이기 설정에서는 마우스 효과를 사용하지 않음
- 회사소개, 솔루션, 사업 분야, 핵심 기술, 인사이트, 소식 순으로 메뉴를 제공하고 문의하기를 별도 버튼으로 연결함
- 업무별 가이드는 인사이트에, 회사와 브랜드 공지는 소식에 표시함 기존 `#/news/grant`와 `#/news#guides` 링크는 인사이트로 연결함
- 초기 언어는 한국어이며 저장소를 사용할 수 있으면 마지막 선택을 브라우저의 `artiordex-language` 키에 저장함
- 첫 화면 제품 바로가기와 전체 솔루션 목록에서 제품 8종의 입력 자료, 결과물, 활용 예시를 확인할 수 있음
- 활용 사례는 가상 지원사업 공고의 수집, 원문 대조, 문서 작성 과정을 보여줌 실제 제품 서버나 외부 AI를 호출하지 않음
- 제품 문의는 메일 앱을 열고, 문의하기 페이지에서는 이메일 주소를 복사할 수 있음

## 관리 위치

- `apps/src/pages/home/`에서 화면을 구성함 `site.ts`에서 메뉴와 사업 분야를, `catalog.ts`에서 제품 목록과 문의 주소를 관리함
- `apps/src/i18n/index.ts`에서 언어 순서와 표시 이름을 정의함 언어별 문구는 `ko.ts`, `en.ts`, `ja.ts`, `de.ts`, `es.ts`, `zh.ts`에서 관리하고 한국어 기준으로 누락된 키를 검사함
- `apps/src/styles/official-site.css`에 반응형 스타일을 정의함
- `apps/public/images/official/`에 원본 인물 삽화, 제품 그래픽, 기술 소개용 링(`ring.webm`)을 보관함
- 메인 사업 분야와 회사소개, 사업 분야 상세에는 같은 폴더의 `kinetic/`에 저장한 입체 버전(`collect.webp`, `automate.webp`, `connect-front.webp`)을 사용하며 이전 히어로 시안은 원본을 유지함
- `Illustrations.tsx`에서 아이콘과 경로를 배치하고 `Showcase.tsx`에서 장면 선택과 움직임을 제어함
- `apps/src/pages/home/film/`의 `BrandFilm.tsx`는 재생과 탐색, `timing.ts`는 장면별 시작 시각, `FilmArt.tsx`는 카메라 이동과 화면 구성을 담당함 언어별 `film.captions` 항목에서 두 줄 카피를 관리함
- 부엉이 시안은 `OwlArt.tsx`에서 장면을 구성함 `OwlMark.tsx`는 심벌과 날개, `flight.ts`는 비행 경로와 날갯짓, `NightSky.tsx`는 배경 지형과 빛을 담당함 장면 이름은 언어별 `film.owlChapters`에서 관리함
- 입자 시안은 `Identity.tsx`에서 원본 SVG의 점 좌표와 색상을 가져옴 `dust.ts`에서 캔버스에 입자를 그리고 `DustArt.tsx`에서 심벌과 배경을 합성함 문구와 장면 이름은 언어별 `film.captions[5]`와 `film.dustChapters`에서 관리함
- 의사결정 시안은 `DecisionArt.tsx`에서 장면을 전환함 `Globe.tsx`와 `Signals.tsx`는 지구본과 지표 분석을, `Outlook.tsx`와 `Advisors.tsx`는 전망과 상담 장면을 담당함 언어별 문구와 실행 단계는 `film.decisionCaptions`와 `film.decisionSteps`에서 관리함
- `CinemaArt.tsx`에서 `apps/public/videos/official/film-live.mp4`와 다국어 자막 `film.liveCaptions`를 동기화하고 15초부터 `DustArt.tsx`에서 부엉이 엔딩을 재생함 영상 재생이 불가능하면 `apps/public/images/official/cinema/`의 사진으로 전환함
- 사진 시안은 `CinemaDetails.tsx`에서 도시와 칩 효과를, `ScreenReport.tsx`에서 모니터와 태블릿의 전망 그래프를 표시함
- 제품 로고는 `apps/public/images/products/`, 부엉이 심벌은 `apps/public/images/artiordex-owl.svg`임

## 실사 영상 출처

[Pexels 라이선스](https://www.pexels.com/license/)에 따라 촬영본을 편집함 출연자는 장면 연출을 위한 모델이며 임직원이나 고객의 추천을 의미하지 않음 태블릿의 월간 보고서는 설명용 그래픽임

| 구간 | 화면 | 촬영자와 원본 |
| --- | --- | --- |
| Data | 서울 도심 야간 타임랩스 | [Timo Volz](https://www.pexels.com/video/a-busy-city-street-at-night-with-many-cars-26690702/) |
| Intelligence | 키보드 입력과 안경에 비친 그래프 | [Yan Krukau](https://www.pexels.com/video/people-typing-on-a-computer-keyboard-8865886/) · [Tima Miroshnichenko](https://www.pexels.com/video/man-looking-at-a-screen-with-charts-7578640/) |
| Automation | 태블릿과 펜의 움직임에 맞춰 월간 보고서를 합성함 | [Jakub Zerdzicki](https://www.pexels.com/video/hand-holding-graphic-tablet-green-screen-display-27668091/) |
| Consulting | 자료를 들고 걸으며 대화하는 두 사람 | [Kindel Media](https://www.pexels.com/video/people-talking-while-walking-7652288/) |
| Artiordex | 입자가 모여 부엉이 로고를 완성함 | 자체 심벌 및 코드 애니메이션 |

## 로컬 실행

Node.js 22와 pnpm 10.7.0 환경에서 실행함

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## 배포 전 확인

`pnpm build` 후 `pnpm preview`에서 다음 동작을 확인함

1. 첫 화면에서 일시 정지, 이전 및 다음 이동과 직접 넘기기를 확인함
2. 전체 제품에서 상세 정보를 열고 Escape로 닫으면 기존 탐색 위치로 돌아옴
3. 공고 사례에서 근거 확인과 초안 작성 선택 시 확인한 출처 2건과 예산 검토 항목을 구분함
4. 모바일과 데스크톱에서 여섯 메뉴와 문의하기로 이동하고 인사이트와 소식의 각 글에서 해당 목록으로 돌아오는지 확인함
5. 언어 6개를 각각 선택해 메뉴, 제품 상세, 메일 제목 번역과 새로고침 후 언어 유지를 확인함
6. 커서 링이 링크 위에서 커지고 화면을 벗어나면 사라지는지 확인함
7. 필름 시안에서 재생 막대의 여섯 구간을 오가고 마지막 부엉이 심벌에서 첫 장면으로 연결되는지 확인함
8. 부엉이 시안의 가로 및 세로 화면에서 선회할 때 양쪽 날개 끝이 보이고 25초마다 같은 로고가 같은 위치에 나타나는지 확인함
9. 입자 시안에서 17초로 직접 이동해 흩어진 점이 원래 심벌로 모이는지 확인함 첫 프레임과 마지막 프레임의 심벌, 문구 및 배경은 동일해야 함
10. 의사결정 시안의 다섯 구간을 순서대로 선택해 지표가 전망 차트와 실행 계획으로 이어지고 20초 이후에만 입자가 나타나는지 확인함
11. 실사 시안에서 세로 화면의 태블릿과 상담 구도, 일시 정지 중 장면 선택, 15초부터 부엉이가 완성되어 20초에 첫 화면으로 이어지는 과정을 확인함

`main`에 푸시하면 GitHub Actions가 `dist`를 `gh-pages`에 게시함

## 개발·AI 안내

- 사이트 런타임에서 외부 LLM을 호출하지 않음
- 콘텐츠 초안·용어 일관성·로고/자산 동기화에만 `~/projects/ars-archive/08_Knowledge/Glossary`, `~/projects/ars-archive/assets`, `kproject mark-sync`, `~/projects/toolkit/.venv/bin/toolkit`을 재사용함
- 해당 콘텐츠 작업은 CAST `medium`과 Toolkit Responses 게이트웨이를 경유함

[개인 페이지](https://artiordex.github.io/) · [GitHub](https://github.com/artiordex) · [문의](mailto:artiordex@gmail.com)
