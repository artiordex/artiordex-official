/*
파일명: flight.ts
경로: apps/src/pages/home/film/kinetic/flight.ts
목적: 회전하는 고리와 초점, 종이비행기의 접힘과 통과를 하나의 SVG 장면으로 연결함
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { flyer, jet, biplane } from './aircraft';
import { construction, pen } from './drawing';
import { ball, clamp, cos, ease, f, g, linear, mix, PI, pop, seq, shade, sin, stroke } from './materials';
import { rocket, slipstream, trajectory } from './rocket';

const sky = '#2f76ff';
const paint = (id: string) => 'url(#' + id + ')';
export const flightDefs = `<defs>
${linear('wing-lit', ['#c8f6ff', '#82d6ff', '#2787ff', '#074be8'], [0, 23, 65, 100], 'x1=".03" y1="0" x2=".73" y2="1"')}
${linear('wing-near', ['#b9e7ff', '#589bff', '#1958ff', '#1731b9'], [0, 22, 64, 100])}
${linear('fold', ['#132ec3', '#0e4bde', '#4eadff'], [0, 53, 100])}
${linear('tail', ['#ffcf78', '#ff762a', '#fa4b13'], [0, 47, 100])}
${linear('wake', ['#94d5ff', '#3a94ff', '#1741f6'], [0, 41, 100], 'x1="0" x2="1" y1="0" y2="0"')}
</defs>`;

// 정사영한 원의 양쪽 호를 분리해 비행기가 고리 안을 지날 때의 앞뒤 관계를 유지함
type Hoop = { full: string; back: string; front: string };
function hoop(
  radius: number,
  tube: number,
  yaw: number,
  roll: number,
  color: number,
  ink = 1,
  guide = false,
): Hoop {
  const rx = f(Math.max(1, radius * Math.abs(cos(yaw))));
  const ry = f(radius);
  const id = 'near' + color;
  const outline = `M0 ${-ry}A${rx} ${ry} 0 1 0 0 ${ry}A${rx} ${ry} 0 1 0 0 ${-ry}Z`;
  const coat = (name: string, size: number, dy: number, dx = 0, opacity = 1) =>
    g(stroke(outline, f(2 * tube * size), paint(name + color)), dx * tube, dy * tube, 1, 0, opacity);
  const shine = `M${f(-rx * 0.91)} ${f(-ry * 0.4146)}A${rx} ${ry} 0 0 1 ${f(rx * 0.41)} ${f(-ry * 0.9121)}`;
  const solid =
    coat('edge', 1, 0) +
    coat('face', 0.92, -0.1, -0.06) +
    coat('face', 0.74, -0.29, -0.1, 0.53) +
    coat('face', 0.51, -0.46, -0.14, 0.35) +
    g(stroke(shine, f(tube * 0.085), 'white'), -tube * 0.18, -tube * 0.77, 1, 0, 0.42);
  const contour = (w: number) => {
    const x = f(Math.max(3, rx + w)),
      y = f(ry + w);
    return `M0 ${-y}A${x} ${y} 0 1 0 0 ${y}A${x} ${y} 0 1 0 0 ${-y}Z`;
  };
  const tracery =
    ink >= 1
      ? ''
      : pen(contour(tube), ease(ink, 0, 0.63), 3.5) + pen(contour(-tube), ease(ink, 0.14, 0.72), 3.5);
  const guideLines =
    guide && ink < 0.72
      ? g(
          stroke(contour(tube), 2.6, sky) + stroke(contour(-tube), 2.6, sky),
          0,
          0,
          1,
          0,
          0.32 * ease(ink, 0, 0.2) * (1 - ease(ink, 0.42, 0.72)),
        )
      : '';
  const shape =
    ink >= 1
      ? solid
      : guideLines +
        g(tracery, 0, 0, 1, 0, 1 - ease(ink, 0.69, 1)) +
        g(solid, 0, 0, 1, 0, ease(ink, 0.48, 0.96));
  const split = (near: boolean) =>
    `<clipPath id="${id}${+near}"><rect x="${near ? -500 : -0.35}" y="-500" width="501" height="1000"/></clipPath><g clip-path="url(#${id}${+near})">${shape}</g>`;
  return {
    full: g(shape, 0, 0, 1, roll),
    back: g(split(false), 0, 0, 1, roll),
    front: g(split(true), 0, 0, 1, roll),
  };
}

// 각 고리를 닫힌 타원으로 회전시켜 겹쳐지는 동안에도 앞뒤 반원의 절단면이 생기지 않게 함
function orbitingLenses(t: number, pulse: number) {
  const lenses = [
    [218, 30, 0, 67, 2.7, 1],
    [149, 25, 5, 112, 0.72, -1],
    [87, 20, 2, 158, -1.47, 1],
  ];
  return lenses
    .map(([radius, tube, color, reach, phase, spin], i) => {
      const at = 4.03 + i * 0.085;
      const lock = ease(t, 5.38 + 0.14 * i, 6.42 + 0.13 * i);
      const free = 1 - lock;
      const exit = ease(t, 7.58 + i * 0.03, 8.04);
      const turn = (t - 4.95) * (2.76 + 0.24 * i);
      const orbit = turn + phase;
      const x = reach * free * cos(orbit);
      const y = reach * 0.84 * free * sin(orbit);
      const tilt = (0.97 - 0.08 * i + 0.235 * sin(turn * 1.42 + phase)) * free;
      const roll = spin * (54 * sin(turn * 1.13 + 0.62) + 11 * cos(orbit)) * free + spin * 74 * exit;
      const ring = hoop(radius, tube, tilt, roll, color, (t - at) / 0.79, true);
      const scale = pop(t, at, 0.9) * (1 + 0.034 * sin(PI * pulse)) * (1 - exit);
      return g(ring.full, x, y, scale, 0, 1 - exit);
    })
    .join('');
}
function focus(t: number, version: number) {
  const invention = version >= 4;
  const continuous = version >= 5;
  const orbit = version >= 6;
  const settled = ease(t, 5.02, 6.86);
  const hit = pop(t, 6.61, 0.58);
  const exit = ease(t, 7.73, 8.68);
  const pulse = ease(t, 6.71, 7.43);
  const back: string[] = [],
    front: string[] = [];
  const rings = [
    [226, 33, 0, -76, -4, -50, 1.06],
    [152, 28, 5, 46, -10, 38, 1.21],
    [88, 23, 2, 112, 44, -36, 0.84],
  ];
  if (orbit) back.push(orbitingLenses(t, pulse));
  else if (continuous) {
    // 세 렌즈의 광축과 중심 구슬이 한 점에 모일 때까지 각 타원을 통째로 투영함
    [
      [215, 30, 0, -186],
      [149, 26, 5, -18],
      [87, 21, 2, 110],
    ].forEach(([radius, tube, color, x], i) => {
      const at = 4.04 + i * 0.096;
      const spread = 1 - ease(t, 5.08 + i * 0.1, 6.64 + i * 0.09);
      const collapse = ease(t, 7.62, 8.15);
      const ring = hoop(radius, tube, (1.27 - 0.06 * i) * spread, -12 * spread, color, (t - at) / 0.85);
      const k = pop(t, at, 0.94) * (1 + 0.035 * sin(PI * pulse)) * (1 - collapse);
      back.push(g(ring.full, x * spread, -x * 0.21 * spread, k, 0, 1 - collapse));
    });
  } else
    rings.forEach(([radius, tube, color, x, y, roll, yaw], i) => {
      const enter = pop(t, 4 + 0.105 * i, 0.94);
      const a = 1 - ease(t, 5.01 + 0.12 * i, 6.52 + 0.13 * i);
      const u = ease(t, 7.67 + 0.105 * i, 8.45 + 0.1 * i);
      const turn = (t - 4) * 1.93 + i * 2.35;
      const dx = (x + 45 * sin(turn)) * a - 288 * u;
      const dy = (y + 93 * cos(turn)) * a + 38 * u;
      const ring = hoop(
        radius,
        tube,
        a * (yaw + 0.29 * sin(turn)) + 1.4 * u,
        (roll + 31 * sin(turn)) * a + 40 * u,
        color,
        invention ? (t - 4 - i * 0.1) / 1.05 : 1,
      );
      const scale = enter * (1 + 0.036 * sin(PI * pulse)) * (1 - 0.49 * u);
      back.push(g(ring.back, dx, dy, scale, 0, 1 - u));
      front.unshift(g(ring.front, dx, dy, scale, 0, 1 - u));
    });
  const fade = 1 - ease(t, 7.55, 8.16);
  const center = 1 - settled;
  const spiral = (t - 4.78) * 3.75;
  const distance = 1 - ease(t, 5.5, 6.73);
  // 초점의 구슬이 다음 장면 종이비행기의 첫 획으로 이어짐
  const handoff = ease(t, 7.65, 8.04);
  const x = orbit
    ? 200 * distance * cos(spiral) - 186 * handoff
    : continuous
      ? 220 * center
      : 188 * center * cos(t * 3) + 59 * exit;
  const y = orbit
    ? 148 * distance * sin(spiral) + 41 * handoff - 75 * sin(PI * handoff)
    : continuous
      ? -46 * center
      : 135 * center * sin(t * 3) - 15 * exit;
  const r = orbit
    ? mix((47 + 10 * sin(pulse * PI)) * pop(t, 4.18, 0.72), 9, handoff)
    : (47 + 10 * sin(pulse * PI)) *
      pop(t, 4.25, 0.67) *
      (1 - ease(t, continuous ? 7.73 : 7.92, continuous ? 8.18 : 8.39));
  const core =
    shade(x + 4, y + r * 0.76, r * 1.5, r * 0.49, 0.68 * (orbit ? 1 - handoff : 1)) + ball(x, y, r, 1);
  // 마지막 초점이 맞는 순간 네 모서리가 닫히고 얇은 파동이 번짐
  const gap = 292 - 49 * hit;
  const guides = seq(4, (i) => g(g(stroke('M-52 0H-20Q0 0 0 20V52', 9, sky), gap, -gap), 0, 0, 1, i * 90));
  const ripples = seq(2, (i) => {
    const p = ease(t, 6.67 + 0.12 * i, 7.54 + 0.12 * i);
    return `<circle r="${f(56 + 253 * p)}" stroke="${i ? 'white' : '#64b6ff'}" stroke-width="${f(6 - 4 * p)}" fill="none" opacity="${f(sin(PI * p) * 0.72)}"/>`;
  });
  const sparks = seq(6, (i) => {
    const angle = (i * PI) / 3 + t * 0.7,
      dist = 276 + 29 * sin(i + t * 2);
    const size = pop(t, 4.32 + i * 0.08, 0.74) * (1 - ease(t, 5.84 + i * 0.05, 6.62 + i * 0.05));
    return ball(
      dist * cos(angle),
      dist * 0.9 * sin(angle),
      [18, 26, 12, 17, 11, 24][i] * size,
      [1, 3, 0, 2, 4, 5][i],
    );
  });
  return (
    shade(0, 288, 283, 40, 0.58 * ease(t, 4, 4.5) * (1 - (orbit ? handoff : exit))) +
    back.join('') +
    (version === 5 ? '' : sparks) +
    core +
    front.join('') +
    ripples +
    g(guides, 0, 0, 1, 0, fade * ease(t, 6.22, 6.7))
  );
}

type Point = [number, number];
function path(points: Point[]) {
  return points.map(([x, y], i) => (i ? 'L' : 'M') + f(x) + ' ' + f(y)).join('');
}
// 기체의 중심선을 축으로 날개를 접고, 기울기에 맞게 앞뒤 날개의 투영 길이를 계산함
function glider(t: number, bank: number) {
  const fold = ease(t, 8.35, 9.35);
  const roll = bank + sin(fold * PI) * 0.32;
  const project = (x: number, y: number, z: number): Point => {
    const s = 810 / (810 - z * cos(roll) + y * sin(roll));
    return [x * s, (y * cos(roll) + z * sin(roll)) * s];
  };
  const nose: Point = [211, 0];
  const keel = project(-102, 76 * fold, 0);
  const left = project(-104, 0, -mix(13, 29, fold));
  const right = project(-104, 0, mix(13, 29, fold));
  const far = project(-164, -103 * sin(PI * fold), -183);
  const near = project(-164, -57 * sin(PI * fold), 183);
  const face = (pts: Point[], id: string) =>
    `<path d="${path(pts)}Z" fill="${paint(id)}" stroke="${paint(id)}" stroke-width="5" stroke-linejoin="round"/>`;
  const edge = (a: Point, b: Point) => stroke(path([a, b]), 2, '#ffffffa3');
  const q = ease(t, 8.13, 8.79);
  const outline = path([nose, far, left, right, near, nose, left]) + path([right, nose]);
  const drawing = `<path d="${outline}" pathLength="1" stroke="#447ffa" fill="#eaf4ff" stroke-width="3.6" stroke-dasharray="${f(q)} 2" stroke-linejoin="round"/>`;
  const back = face([nose, far, left], 'wing-lit') + edge(far, nose);
  const spine = face([nose, left, keel], 'fold') + face([nose, [keel[0], keel[1] * 0.61], right], 'tail');
  const front = face([nose, right, near], 'wing-near') + edge(nose, right) + edge(right, near);
  return (
    g(drawing, 0, 0, 1, 0, (1 - ease(t, 8.67, 9.14)) * ease(t, 8.12, 8.42)) +
    g(back + spine + front, 0, 0, 1, 0, ease(t, 8.51, 9.05))
  );
}

function takeoff(t: number, withRocket: boolean) {
  const launch = ease(t, 9.2, 9.98),
    fly = ease(t, 9.58, 11.64),
    climb = ease(t, 11.28, 12.16);
  const angle = fly * PI * 1.73;
  const change = withRocket ? ease(t, 11.33, 12.04) : 0;
  const pose = trajectory(t);
  const x = mix(-99 * launch + fly * 143 + climb * 339, pose.x, change);
  const y = mix(-23 + 18 * sin((t - 8.1) * 3) + launch * 76 * sin(angle) - climb * 278, pose.y, change);
  const rotation = mix(-22 + launch * (18 + 20 * cos(angle)) - 24 * climb, pose.r, change);
  const scale = mix((1.14 - 0.52 * launch + 0.12 * fly + 0.29 * climb) * pop(t, 8.03, 0.9), pose.s, change);
  const bank = 1.15 - 0.31 * launch + 0.24 * sin(angle) + 0.15 * climb;
  const fold = withRocket ? ease(t, 11.56, 12.19) : 0;
  const paper = fold < 1 ? g(glider(t, bank + 0.43 * change), 0, 0, 1, 0, 1 - fold, 1 - 0.92 * fold) : '';
  const craft = g(
    paper + (withRocket ? rocket(t) : ''),
    x,
    y,
    scale,
    rotation,
    withRocket ? 1 : 1 - ease(t, 11.78, 12.05),
  );
  const drafting = seq(3, (i) => {
    const y0 = [-117, 0, 117][i];
    return `<path d="M-282 ${y0}h560 M${y0 * 1.5} -180v360" stroke="#6baefb" stroke-dasharray="6 10" stroke-width="2.4"/>`;
  });
  const grid = g(drafting, 0, 0, 1, -22, 0.58 * ease(t, 8, 8.44) * (1 - ease(t, 8.9, 9.53)));
  const trails = seq(3, (i) => {
    const length = clamp((t - 9.37) * 2) * (1 - 0.19 * i);
    if (!length) return '';
    const start = x - 84 * scale;
    const end = Math.max(-340, start - 288 * length);
    const yy = y - 43 * scale * sin((rotation * PI) / 180) + (i - 1) * 16;
    const d = `M${f(start)} ${f(yy)}Q${f((start + end) / 2)} ${f(yy - (start - end) * sin((rotation * PI) / 180))} ${f(end)} ${f(yy + 84 * sin(angle - 0.9) + 190 * climb)}`;
    return g(
      stroke(d, i === 1 ? 7 : 3, i === 1 ? paint('wake') : '#63affa'),
      0,
      0,
      1,
      0,
      0.62 * length * (1 - ease(t, 11.68, 12.01)),
    );
  });
  // 고리 중심을 지나는 동안 앞쪽 호만 기체를 가리도록 깊이 순서로 합성함
  const backs: string[] = [],
    fronts: string[] = [];
  for (const [crossing, color, h] of [
    [10.16, 0, 62],
    [11.06, 2, -72],
  ]) {
    const delta = t - crossing,
      arrive = ease(delta, -0.67, -0.34),
      depart = ease(delta, 0.36, 0.66);
    const visible = arrive * (1 - depart);
    if (!visible) continue;
    const u = clamp((delta + 0.6) / 1.2);
    const tx = mix(-99, 44, ease(crossing, 9.58, 11.64)) - delta * 484;
    const ty = h + 31 * delta;
    const ring = hoop(186, 22, 1.15, 0, color);
    const layer = (body: string) => g(body, tx, ty, 0.76 + 0.39 * u, -11 + 8 * u, visible);
    const glint = seq(6, (i) => {
      const a = (i * PI) / 3 + 0.37;
      const r = 195 + 97 * ease(delta, 0, 0.46);
      return ball(
        0.53 * r * cos(a),
        r * sin(a),
        [8, 13, 19][i % 3] * sin(PI * ease(delta, -0.07, 0.47)),
        [1, 4, 5][i % 3],
      );
    });
    backs.push(layer(ring.back + glint));
    fronts.push(layer(ring.front));
  }
  const streaks = seq(11, (i) => {
    const u = (t * 1.75 + i * 0.271) % 1;
    const x0 = 285 - 536 * u;
    const y0 = (i % 2 === 0 ? -1 : 1) * (134 + ((i * 47) % 148)) + 17 * sin(t + i);
    const r = clamp(sin(u * PI) * 1.7);
    return g(stroke('M-22 0h44', 5, i % 3 === 0 ? '#9be1ed' : '#b8d3fc'), x0, y0, r, -6, 0.86);
  });
  const lines = g(streaks, 0, 0, 1, 0, ease(t, 9.39, 9.91) * (1 - ease(t, 11.61, 11.97)));
  return (
    shade(x * 0.59, 255, 260 * scale, 40, 0.57 * ease(t, 8.32, 8.8) * (1 - ease(t, 11.58, 12))) +
    grid +
    lines +
    (withRocket ? slipstream(t) : '') +
    backs.join('') +
    trails +
    craft +
    fronts.join('')
  );
}

export function flight(t: number, version: number) {
  const until = version >= 6 ? 8.04 : version === 5 ? 8.19 : 8.7;
  const lenses = t < until ? focus(t, version) : '';
  if (t < (version >= 6 ? 8.04 : 8)) return lenses;
  const craft =
    version >= 5
      ? continuousFlight(t, version >= 11)
      : version === 4
        ? evolution(t)
        : takeoff(t, version >= 3);
  return lenses + craft;
}

// 고리를 기준으로 투영 크기를 줄이고 다음 설계의 중심선을 같은 높이에 이어 그리는 장면임
function evolution(t: number) {
  const one = ease(t, 9.29, 9.93),
    two = ease(t, 11.06, 11.73);
  const rotation = ease(t, 12.87, 13.72);
  const first = ease(t, 9.81, 10.41),
    second = ease(t, 11.54, 12.2);
  const height = 22 * sin((t - 8) * 3.9);
  const paper = g(
    glider(t, 1.15 - 0.47 * one),
    -14 - 52 * one,
    height,
    1.12 * pop(t, 8.03, 0.81) - 0.68 * one,
    -22 + 21 * one,
    1 - ease(t, 9.7, 9.99),
  );
  const early =
    t < 9.68 || t >= 11.84
      ? ''
      : g(
          flyer(t, (t - 9.68) / 0.91),
          -24 + 38 * first - 53 * two,
          height + 7,
          0.59 + 0.39 * first - 0.49 * two,
          -4 + 3 * sin(t * 5),
          1 - ease(t, 11.48, 11.83),
        );
  const modern =
    t < 11.48 || t >= 13.69
      ? ''
      : g(
          jet(t, (t - 11.48) / 0.87),
          -25 + 30 * second - 34 * rotation,
          height + 44 * rotation,
          0.59 + 0.46 * second - 0.24 * rotation,
          -5 - 29 * rotation,
          1 - ease(t, 13.24, 13.67),
          (0.59 + 0.46 * second) * (1 - 0.47 * rotation),
        );
  const pose = trajectory(t, true);
  const ascent = t >= 13.24 ? g(rocket(t, true), pose.x, pose.y, pose.s, pose.r) : '';
  const guides = [8.09, 9.66, 11.47, 13.22].map(
    (at) => ease(t, at, at + 0.26) * (1 - ease(t, at + 0.51, at + 0.94)),
  );
  const grid = construction(Math.max(...guides));
  const rear: string[] = [],
    front: string[] = [];
  for (const [at, color] of [
    [9.81, 0],
    [11.6, 2],
  ]) {
    const delta = t - at;
    const visible = ease(delta, -0.55, -0.29) * (1 - ease(delta, 0.28, 0.55));
    if (!visible) continue;
    const ring = hoop(183, 21, 1.1, 0, color);
    const layer = (a: string) => g(a, -33 - delta * 670, height, 0.87 + 0.32 * delta, -7, visible);
    rear.push(layer(ring.back));
    front.push(layer(ring.front));
  }
  const speed = seq(12, (i) => {
    const u = (t * 1.32 + i * 0.23) % 1;
    return g(
      stroke('M-45 0H45', 5, i % 2 ? '#b7d9fa' : '#92eada'),
      336 - 686 * u,
      (i % 2 ? -1 : 1) * (158 + i * 9),
      sin(u * PI),
      -4,
      0.68,
    );
  });
  const moving = ease(t, 9.05, 9.53) * (1 - ease(t, 13.01, 13.59));
  return (
    shade(0, 256, 251, 35, 0.52 * ease(t, 8.23, 8.79) * (1 - ease(t, 14, 14.61))) +
    grid +
    g(speed, 0, 0, 1, 0, moving) +
    slipstream(t, true) +
    rear.join('') +
    paper +
    early +
    modern +
    ascent +
    front.join('')
  );
}

// 고리의 앞쪽 호가 지나가는 자리에서만 도면이 교체됨
function throughRing(delta: number, color: number, before: string, after: string, axis: string) {
  const x = f(31 - 490 * delta),
    ry = 211,
    yaw = 1.37,
    rx = f(ry * cos(yaw));
  // 주황색 구슬이 앞쪽 호와 처음 맞닿기 전에 고리를 완전히 불투명하게 만듦
  const alpha = ease(delta, -0.63, axis ? -0.55 : -0.43) * (1 - ease(delta, 0.43, 0.63));
  const ring = hoop(ry, 19, yaw, 0, color);
  const side = (side: number, body: string) => {
    const id = side < 0 ? 'inbound' : 'outbound';
    return `<clipPath id="${id}"><path d="M${x} -${ry}A${rx} ${ry} 0 0 0 ${x} ${ry}H${side}V-${ry}Z"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
  };
  return (
    g(ring.back, x, 0, 1, 0, alpha) +
    side(-480, before) +
    side(480, after) +
    axis +
    g(ring.front, x, 0, 1, 0, alpha)
  );
}

function continuousFlight(t: number, depth: boolean) {
  const at1 = 9.92,
    at2 = 11.77;
  const turn = ease(t, 12.57, 13.1);
  const pose = trajectory(t, true);
  const x = -77 * (1 - ease(t, 8.3, 13.78));
  const y = mix(12 * sin((t - 8) * 3.15), pose.y, turn);
  const angle = mix(-9 - 9 * (1 - ease(t, 8.75, 9.6)) + 1.7 * sin(3 * t), pose.r, turn);
  const paper =
    t < at1 + 0.63 ? g(glider(t, 1.03 - 0.46 * ease(t, 8.84, 9.7)), 0, 0, 1.06 * pop(t, 8.07, 0.8)) : '';
  const pioneer =
    t > at1 - 0.63 && t < at2 + 0.63 ? g(biplane(t, 0.56 + 0.44 * ease(t, 9.74, 10.45)), 0, 0, 0.88) : '';
  const stow = ease(t, 13.07, 13.95);
  const airliner =
    t > at2 - 0.63 && stow < 1
      ? g(
          jet(t, 0.56 + 0.44 * ease(t, 11.61, 12.27), stow),
          0,
          0,
          0.91 - 0.24 * stow,
          0,
          1 - ease(t, 13.33, 13.75),
          0.91 + 0.12 * stow,
        )
      : '';
  const launch = t > 13.07 ? g(rocket(t, true, true), 0, 0, pose.s, 0, ease(t, 13.07, 13.18)) : '';
  // 주황색 구슬이 종이의 접힌 선을 그린 뒤 각 동체의 중심을 지나 로켓의 띠에 닿음
  const draw = ease(t, 8.04, 8.64);
  const end = 226 * draw - 136 * stow;
  const tail = -116 + 23 * stow;
  const stylus = g(
    pen(`M${f(tail)} 0H${f(end)}`, draw, 4.6, '#ff892b') +
      ball(mix(tail, end, draw), 0, 9 + 4 * sin(draw * PI), 1),
    0,
    0,
    1,
    0,
    1 - ease(t, 13.17, 13.65),
  );
  // 중심선과 끝 구슬은 기체 위를 지나되 가까운 호 뒤에 놓임
  const axis = depth ? stylus : '';
  let design: string;
  if (Math.abs(t - at1) < 0.63) design = throughRing(t - at1, 0, paper, pioneer, axis);
  else if (Math.abs(t - at2) < 0.63) design = throughRing(t - at2, 2, pioneer, airliner, axis);
  else design = (t < at1 ? paper : t < at2 ? pioneer : launch + airliner) + axis;
  const grid = Math.max(
    ...[8.03, 9.4, 11.24, 13.01].map((at) => ease(t, at, at + 0.33) * (1 - ease(t, at + 0.53, at + 1.04))),
  );
  const wind = seq(14, (i) => {
    const u = ((t - 8) * 0.78 + Math.max(0, t - 10.18) * 0.51 + Math.max(0, t - 11.9) * 0.68 + i * 0.217) % 1;
    const h = (i % 2 ? 1 : -1) * (118 + ((i * 47) % 141));
    return g(
      stroke('M-35 0h70', 4.5, i % 3 ? '#aacdff' : '#72decc'),
      303 - 606 * u,
      h,
      Math.sin(PI * u),
      -7,
      0.72,
    );
  });
  const moving = ease(t, 8.9, 9.53) * (1 - ease(t, 13.02, 13.66));
  return (
    shade(0, 265, 243, 37, 0.5 * ease(t, 8.18, 8.75) * (1 - ease(t, 14, 14.7))) +
    g(construction(grid), x, y, 1, angle) +
    g(wind, 0, 0, 1, 0, moving) +
    slipstream(t, true) +
    g(design + (depth ? '' : stylus), x, y, 1, angle)
  );
}
