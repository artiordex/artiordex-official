/*
=============================================================================
파일명: dust.ts
경로: apps/src/pages/home/film/dust.ts
목적: 부엉이 원화에서 얻은 점을 물결과 나선으로 흘려보내고 같은 좌표에 다시 모음
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { ease, mix, noise, turn, unit } from './timing';

import type { Point } from './Identity';

export const sampleSize = 176;
const { sin, cos } = Math;

// 무작위 수는 처음에만 계산하므로 어느 프레임으로 이동해도 입자별 출발점과 도착점이 같음
export function createDust(points: Point[]) {
  return points.map(({ x, y, color }, i) => {
    const lane = noise(i + 34);
    const strand = Math.floor(lane * 4);
    const u = noise(i + 525);
    const v = noise(i + 85);
    const w = noise(i + 319);
    const mass = noise(i + 831);
    const width = noise(i + 211) * 2 - 1;
    const fog = (noise(i + 349) * 2 - 1) ** 3;
    const order = 0.5 - 0.68 * x + 0.5 * y;
    const release = 2.55 + 2.65 * order;
    const flow = (0.5 - order) * 2.87 + (noise(i + 603) - 0.5) * 0.75;
    const hue = unit(0.53 - (lane - 0.5) * 0.85 + (v - 0.5) * 0.34 + y * 0.25);
    return {
      x: 384 * x,
      y: 384 * y,
      color,
      release,
      start: release + u * 0.49,
      drift: v,
      size: mass,
      width,
      fog,
      strand,
      flow,
      radial: 1 / (1 + Math.exp(-2.24 * flow)),
      tint: Math.floor(hue * 35),
      phase: turn * noise(i + 138),
      returnAt: 17.56 + v * 1.1 + mass * 0.48,
      landAt: 20.26 + v * 1.34 + w * 0.22,
    };
  });
}

type Field = ReturnType<typeof createDust>;

// 밤에는 흰빛을 더해 같은 입자가 어두운 배경에서도 보이게 함
function palette(night: number) {
  return Array.from({ length: 36 }, (_, i) => {
    const h = i / 35;
    const light = ease(night, 0.54 - 0.4 * h, 0.85 - 0.46 * h);
    const r = mix(34 - 32 * h, 17 + 210 * h ** 2, light);
    const g = mix(50 + 142 * h, 80 + 170 * h, light);
    const b = mix(236 + 18 * h, 255, light);
    return 'rgb(' + Math.round(r) + ' ' + Math.round(g) + ' ' + Math.round(b) + ')';
  });
}

export function paintDust(
  layer: HTMLCanvasElement,
  glow: HTMLCanvasElement,
  field: Field,
  t: number,
  night: number,
  mobile: boolean,
) {
  const ctx = layer.getContext('2d');
  if (!ctx) return;
  const ratio = Math.min(devicePixelRatio, 2);
  const w = Math.round(layer.clientWidth * ratio);
  const h = Math.round(layer.clientHeight * ratio);
  if (!w || !h) return;
  if (layer.width !== w || layer.height !== h) {
    layer.width = w;
    layer.height = h;
  }
  ctx.resetTransform();
  ctx.clearRect(0, 0, w, h);
  const scale = mobile ? Math.min(w / 760, h / 1260) : Math.min(w / 1440, h / 810);
  ctx.setTransform(scale, 0, 0, scale, w / 2, h / 2);
  const shades = palette(night);
  const roll = ease(t, 9.78, 13.17);
  const spin = ease(t, 14.32, 19.38);
  const returning = t >= 17;
  const nightLift = ease(night, 0.21, 0.74);
  const opacity = 1 - ease(t, 21.7, 22.29);
  const lean = -0.31 + 0.24 * sin(t * 0.61);
  const cosLean = cos(lean),
    sinLean = sin(lean);
  const wide = mobile ? 0.68 : 1;
  const height = mobile ? 1.43 : 1;
  const spark = ease(t, 3.5, 6.4) * (1 - ease(t, 20, 21.9));

  for (const p of field) {
    const ready = ease(t, p.release - 0.54, p.release + 0.04);
    if (!ready) continue;
    const release = ease(t, p.start, p.start + 2.73);
    const arrival = ease(t, p.returnAt, p.landAt);
    const free = release * (1 - arrival);
    const scatter = unit(free * 9);
    const { strand, width, fog, size, drift, phase } = p;
    const depth = sin(phase + t * 0.55);
    let x = p.x,
      y = p.y;
    if (free > 0) {
      let sx = 0,
        sy = 0;
      const band = width ** 3;
      if (roll < 1) {
        // 여러 겹의 얇은 물결이 각기 다른 속도로 휘어지며 하나의 흐름이 됨
        const u = p.flow + 0.104 * sin(0.74 * t + p.flow * 1.4) + 0.076 * (t - 8);
        const a = u * 3.32 - (t - 8) * 1.36 + strand * 0.48;
        const sheet = sin(a * 0.64 + 0.43 * t + strand * 0.55);
        sx = 839 * u + band * 31 * sin(a) + fog * 67;
        sy =
          124 * sin(a) -
          92 * u +
          strand * 23 -
          36 +
          (79 + 16 * strand) * band * sheet +
          26 * sin(a * 1.8 + 1.2 * band) +
          fog * (22 + 82 * drift);
      }
      if (roll > 0) {
        // 입자를 네 개의 나선으로 감아 중심부터 바깥까지 끊기지 않게 연결함
        const radial = p.radial;
        const angle =
          0.8 * (t - 14) +
          (strand * turn) / 4 -
          radial * (5 + spin * 2.75) +
          arrival * 1.83 +
          0.28 * band +
          0.22 * fog;
        const spread = 1 + spin * 0.42;
        const radius =
          spread * (33 + 531 * radial ** 1.5 + (14 + radial * 77) * band + fog * (28 + 106 * radial));
        const xz = radius * cos(angle);
        const yz =
          radius * sin(angle) * (0.66 + 0.148 * sin((t - 12) * 1.13)) +
          (1 - spin) * (width * 16 + 31 * sin(2 * angle - 0.84 * t + strand * 0.19));
        sx = mix(sx, xz * cosLean - yz * sinLean, roll);
        sy = mix(sy, xz * sinLean + yz * cosLean, roll);
      }
      if (returning) {
        x = sx * free * wide + p.x * arrival;
        y = sy * free * height + p.y * arrival;
      } else {
        const bend = sin(Math.PI * release);
        x = mix(x, sx * wide, free) + bend * (302 + depth * 53 + cos(phase + t) * 66) * wide;
        y = mix(y, sy * height, free) + bend * (-119 + 112 * width + 76 * sin(phase + t * 2)) * height;
      }
    }
    if (Math.abs(x) * scale > w * 0.5 + 32 || Math.abs(y) * scale > h * 0.5 + 32) continue;
    const shimmer = 0.5 + 0.5 * sin(phase + t * 2.74);
    const weight = 1 - Math.abs(fog) * 0.53;
    const brightness = (0.52 + 0.46 * shimmer) * weight;
    const large = size > 0.99;
    const r = mix(1.31, (0.71 + 1.24 * size * size + 0.36 * depth) * (large ? 1.74 : 1), scatter);
    const alpha = opacity * ready * mix(0.99, brightness, scatter);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = returning
      ? arrival > 0.978
        ? p.color
        : shades[p.tint]
      : release < 0.012
        ? p.color
        : shades[p.tint];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, turn);
    ctx.fill();
    if (large && spark > 0) {
      ctx.globalAlpha = 0.09 * alpha * spark;
      ctx.beginPath();
      ctx.arc(x, y, r * (2.7 + 2 * nightLift), 0, turn);
      ctx.fill();
      ctx.globalAlpha = 0.2 * alpha * spark;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.65, 0, turn);
      ctx.fill();
    }
  }

  // 저해상도로 줄인 빛을 겹쳐 입자가 모인 곳만 은은하게 밝힘
  if (nightLift > 0) {
    const g = glow.getContext('2d');
    if (!g) return;
    const width = Math.max(1, Math.ceil(w / (scale * 8))),
      height = Math.max(1, Math.ceil(h / (scale * 8)));
    if (glow.width !== width || glow.height !== height) {
      glow.width = width;
      glow.height = height;
    }
    g.clearRect(0, 0, width, height);
    g.imageSmoothingQuality = 'high';
    g.drawImage(layer, 0, 0, width, height);
    ctx.resetTransform();
    ctx.globalAlpha = nightLift * 0.92;
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(glow, 0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  }
}
