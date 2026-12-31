/*
=============================================================================
파일명: flight.ts
경로: apps/src/pages/home/film/flight.ts
목적: 로고의 이륙과 착지, 선회 경로와 날개 관절을 초 단위로 계산함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { ease, mix, unit } from './timing';

type Key = [second: number, value: number];

// 각 포즈 사이를 가감속하면서 연결함
function keys(t: number, k: Key[]) {
  for (let i = 1; i < k.length; i++) {
    const [time, value] = k[i];
    if (t <= time) return mix(k[i - 1][1], value, ease(t, k[i - 1][0], time));
  }
  return k[k.length - 1][1];
}

export function windowAt(t: number, a: number, b: number, c: number, d: number) {
  return ease(t, a, b) * (1 - ease(t, c, d));
}

// 상승 기류를 탈 때는 활공하고, 급상승과 착지 직전에 다시 날개를 저음
const strokes: Key[] = [
  [2.8, -0.3],
  [4.05, 0.79],
  [4.66, -0.95],
  [5.24, 0.89],
  [5.73, -0.87],
  [6.56, 0.34],
  [7.44, 0.17],
  [8.1, 0.38],
  [8.77, -0.63],
  [9.46, 0.56],
  [9.96, -0.65],
  [10.76, 0.12],
  [11.68, 0.26],
  [12.5, 0.02],
  [13.14, 0.78],
  [13.68, -0.94],
  [14.23, 0.92],
  [14.74, -0.93],
  [15.34, 0.93],
  [15.91, -0.86],
  [16.8, 0.17],
  [17.71, 0.38],
  [18.53, -0.27],
  [19.39, 0.78],
  [20.24, -0.57],
  [20.94, 0.35],
  [21.6, -0.34],
  [22.24, 0],
];

export function pose(t: number, mobile: boolean) {
  const flight = windowAt(t, 2.43, 4.06, 20.23, 22.38);
  const spread = windowAt(t, 2.82, 4.18, 20.52, 22.22);
  const close = mobile ? 0.78 : 1;
  const wide = mobile ? 0.525 : 1;
  const scale = keys(t, [
    [0, 0.208 * close],
    [2.05, 0.208 * close],
    [3.3, 0.324 * close],
    [4.27, 0.276 * wide],
    [5.94, 0.169 * wide],
    [7.8, 0.106 * wide],
    [9.2, 0.137 * wide],
    [10.85, 0.213 * wide],
    [12.5, 0.132 * wide],
    [14.6, 0.176 * wide],
    [16.8, 0.113 * wide],
    [18.77, 0.231 * wide],
    [19.78, 0.282 * wide],
    [20.52, 0.26 * wide],
    [21.88, 0.327 * close],
    [23.23, 0.208 * close],
  ]);
  const x = keys(t, [
    [0, -238 * close],
    [2, -238 * close],
    [3.85, 0],
    [5.1, 20 * wide],
    [7.32, 325 * wide],
    [10.38, -217 * wide],
    [12.77, -312 * wide],
    [15.16, 235 * wide],
    [16.9, 132 * wide],
    [18.95, 0],
    [21.78, 0],
    [23.23, -238 * close],
  ]);
  const y =
    keys(t, [
      [0, -16 * close],
      [2, -16 * close],
      [2.48, 14],
      [3.97, -31],
      [4.9, -80],
      [6.96, 21],
      [8.3, 77],
      [10.65, -48],
      [12.54, 74],
      [13.5, 1],
      [15.2, -121],
      [17.05, -55],
      [18.7, 0],
      [19.94, -25],
      [21.42, -12],
      [22.21, 13],
      [23.23, -16 * close],
    ]) * (mobile ? 1.32 : 1);
  const bank = keys(t, [
    [0, 0],
    [1.38, 0],
    [1.99, 6],
    [2.46, -5],
    [3.33, 9],
    [4.14, 0],
    [5.91, 16],
    [7.46, 1],
    [8.52, -24],
    [10.12, -13],
    [11.14, 0],
    [11.85, -8],
    [12.84, 13],
    [13.9, 26],
    [15.48, -10],
    [16.85, -17],
    [18.62, 0],
    [20.22, 0],
    [21.35, -4.5],
    [22.43, 0],
  ]);
  const lift = keys(t - 0.11, strokes);
  return { x, y: y - 22 * lift * spread * wide, bank, flight, spread, scale };
}
export type Pose = ReturnType<typeof pose>;

// 어깨에서 손목, 날개 끝 순서로 회전이 전달되며 굽힘에 따라 화면상 길이가 변함
export function wing(t: number, side: number, body: Pose) {
  const { spread, bank } = body;
  const arm = keys(t, strokes);
  const wrist = keys(t - 0.105, strokes);
  const tip = keys(t - 0.235, strokes);
  const bankWeight = (side * bank) / 30;
  const a = (1 - spread) * 1.2 - 0.4 * arm;
  const b = a * 0.28 - 0.39 * wrist + 0.06 * bankWeight;
  const c = b * 0.36 - 0.46 * tip + 0.04 * bankWeight;
  const shrink = spread * (1 - 0.12 * Math.max(0, bankWeight));
  const bones = [a, b, c].map(angle => [Math.cos(angle) * shrink, Math.sin(angle) * shrink]);
  return (x: number, y: number) => {
    const first = Math.min(x, 575);
    const middle = Math.max(0, Math.min(x - 575, 610));
    const end = Math.max(0, x - 1185);
    const dist = unit(x / 1980);
    const chord = y * spread * (0.97 - 0.21 * Math.abs(wrist) * dist);
    const u =
      first * bones[0][0] + middle * bones[1][0] + end * bones[2][0] + 174 - chord * (Math.sin(b) * 0.44);
    const v = first * bones[0][1] + middle * bones[1][1] + end * bones[2][1] + 50 + chord;
    return { x: side * u, y: v };
  };
}

export function wingTip(t: number, side: number, mobile: boolean) {
  const body = pose(t, mobile);
  const tip = wing(t, side, body)(1950, -465);
  const angle = (body.bank * Math.PI) / 180;
  return {
    x: body.x + body.scale * (tip.x * Math.cos(angle) - tip.y * Math.sin(angle)),
    y: body.y + body.scale * (tip.x * Math.sin(angle) + tip.y * Math.cos(angle)),
  };
}
