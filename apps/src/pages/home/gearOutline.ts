/*
=============================================================================
파일명: gearOutline.ts
경로: apps/src/pages/home/gearOutline.ts
목적: 일러스트와 브랜드 필름에 쓸 기어 윤곽선을 생성함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
// 톱니 끝과 뿌리를 하나의 윤곽으로 이어 앞면 전체에 같은 그라데이션을 적용함
export function gearOutline(teeth: number) {
  const pitch = 4.5 * teeth;
  const root = pitch - 6;
  const tip = pitch + 5;
  const bore = pitch * 0.4;
  const point = (index: number, radius: number) => {
    const angle = (index * 2 * Math.PI) / teeth;
    return `${(radius * Math.cos(angle)).toFixed(3)} ${(radius * Math.sin(angle)).toFixed(3)}`;
  };

  let path = 'M' + point(-0.34, root);
  for (let i = 0; i < teeth; i++) {
    path += `C${point(i - 0.21, root)} ${point(i - 0.23, tip)} ${point(i - 0.12, tip)}`;
    path += `A${tip} ${tip} 0 0 1 ${point(i + 0.12, tip)}`;
    path += `C${point(i + 0.23, tip)} ${point(i + 0.21, root)} ${point(i + 0.34, root)}`;
    path += `A${root} ${root} 0 0 1 ${point(i + 0.66, root)}`;
  }
  return path + `ZM-${bore} 0A${bore} ${bore} 0 1 0 ${bore} 0A${bore} ${bore} 0 1 0 -${bore} 0Z`;
}
