/*
파일명: aircraft.ts
경로: apps/src/pages/home/film/kinetic/aircraft.ts
목적: 초기 복엽기의 날개와 지지대, 현대 여객기의 후퇴익과 제트엔진을 벡터로 그림
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { draft } from './drawing';
import { cos, dot, ease, f, g, linear, PI, seq, stroke } from './materials';

const chord = 'x1=".41" y1=".26" x2=".6" y2=".75"';
export const aircraftDefs = `<defs>
${linear('linen', ['#e9bd80', '#fff4cd', '#fffef5', '#ffe4ab', '#edbc75'], [0, 25, 44, 85, 100], chord)}
${linear('wood', ['#965123', '#f2a958', '#aa5d18'], [0, 40, 100])}
${linear('alloy', ['#94bafa', '#fff', '#d6ecff', '#6297ee'], [0, 18, 69, 100])}
</defs>`;
const surface = (d: string, id: string) => `<path d="${d}" fill="url(#${id})"/>`;
const wing =
  'M-270 51L115 -79Q128 -83 140 -77L252 -25Q264 -17 251 -10L-126 138Q-135 142 -146 136L-270 69Q-281 59 -270 51Z';
function sail() {
  const ribs = seq(17, (i) => {
    const v = i / 16,
      x = -258 + 379 * v,
      y = 48 - 128 * v;
    return stroke(`M${f(x)} ${f(y)}q49 5 ${f(133 - 13 * v)} ${f(88 - 19 * v)}`, 1.5, '#c28a425e');
  });
  return (
    g(surface(wing, 'wood'), 0, 6) +
    surface(wing, 'linen') +
    ribs +
    stroke('M-269 52L121 -79Q130 -81 142 -76L250 -25', 3, '#fffaf1') +
    stroke('M-139 134L253 -15', 3, '#f9d192')
  );
}

function propeller(t: number, i: number, powered = false) {
  const phase = powered
    ? (i ? -1 : 1) * (t - 10) * PI * (3 + 2 * ease(t, 10, 10.7)) + i * 2
    : (t - 10) * PI * 5 + i * 2;
  const blade = 'M-5 1Q-16 -38 -7 -65Q3 -73 6 -55L3 0Q17 47 6 64Q-3 71 -6 53Z';
  return g(
    `<ellipse rx="55" ry="69" fill="#e2f4ff" opacity=".43"/>` +
      seq(3, (k) =>
        g(
          surface(blade, 'wood'),
          0,
          0,
          1,
          (phase * 180) / PI - k * 21 * (powered && i ? -1 : 1),
          k ? 0.13 : 1,
        ),
      ) +
      dot(0, 0, 10, 'url(#metal)') +
      dot(0, 0, 5, 'url(#copper)'),
    0,
    0,
    0.62,
    0,
    1,
    0.93,
  );
}
export function flyer(t: number, progress: number) {
  const support: string[] = [];
  const frame = seq(7, (i) => {
    const x = -138 + 64 * i,
      y = 137 - i * 24.6;
    const posts = `M${x} ${f(y)}v-110`;
    support.push(posts);
    if (i === 6) return stroke(posts, 5, '#ae6a32');
    const xwire = `M${x} ${f(y)}l64 -134.6M${x} ${f(y - 110)}l64 85.4`;
    return stroke(xwire, 1.7, '#87623399') + stroke(posts, 5, '#ac5b23') + stroke(posts, 2, '#fac981');
  });
  const mast = seq(7, (i) => stroke(`M${-264 + 65 * i} ${56 - 22 * i}v-110`, 5, '#af6b32'));
  const tail = 'M-247 -101L-200 -80L-200 -25L-248 -44Z';
  const runners = 'M-100 81L91 186Q105 192 117 179M-42 61L149 164Q168 174 174 157';
  const struts = 'M-227 -93L24 40L-205 -36L-40 50M-227 -57L38 3';
  const brace = 'M-6 57L142 119L192 99L37 22M36 80L120 174L147 121M68 62L164 157L185 103';
  const canard = 'M93 148L229 88L273 108L135 173Z';
  const solid =
    stroke(struts, 4, '#8d5628') +
    surface(tail, 'linen') +
    g(surface(tail, 'linen'), 30, -11) +
    stroke(runners, 6, '#995023') +
    sail() +
    mast +
    g(propeller(t, 0), -195, 14) +
    g(propeller(t, 1), 39, -55) +
    g(
      '<rect x="-37" y="-12" width="70" height="30" rx="6" fill="url(#metal)"/>' +
        seq(5, (i) => stroke('M' + (i * 11 - 24) + ' -17v23', 7, '#173b7a')),
      -7,
      32,
      1,
      19,
    ) +
    frame +
    g(sail(), 0, -110) +
    stroke(brace, 5, '#ad622a') +
    surface(canard, 'wood') +
    g(surface(canard, 'linen'), 0, -4) +
    stroke('M127 147V106M233 110V66', 5, '#a7652d') +
    g(surface(canard, 'wood'), 0, -47) +
    g(surface(canard, 'linen'), 0, -51);
  const top =
    'M-270 -59L115 -189Q128 -193 140 -187L252 -135Q264 -127 251 -120L-126 28Q-135 32 -146 26L-270 -41Q-281 -51 -270 -59Z';
  return draft(solid, [wing, top, tail, struts, runners, brace, canard, ...support], progress, 'flyer', 3.8);
}
const hull =
  'M-275 -25Q-271 -33 -242 -30L149 -35Q204 -36 241 -6Q284 10 265 25C249 44 195 47 142 47L-122 32Q-197 24 -275 -25Z';
const fin = 'M-238 -16L-281 -120Q-277 -124 -251 -120Q-241 -120 -230 -111L-135 -16Z';
const farWing = 'M-21 -24L-147 -158L-110 -160L87 -24Z';
const nearWing = 'M-51 26Q-36 13 63 25L-153 168L-194 166Z';
const nacelle = 'M-37 -23Q-54 1 -34 20L27 26V-26Z';
function engine() {
  return (
    surface(nacelle, 'paint') +
    '<ellipse cx="26" rx="14" ry="26" fill="url(#porcelain)"/><ellipse cx="27" rx="10" ry="21" fill="#103687"/>' +
    stroke('M-27 -15L17 -17', 3, '#bbdbff') +
    dot(30, 0, 4, '#75acff')
  );
}

export function jet(t: number, progress: number, stow = 0) {
  const bank = (1 + 0.13 * cos((t - 12) * 4.7)) * (1 - stow);
  const tail = 'M-225 -20L-302 39L-267 45L-164 -5Z';
  const glass = 'M188 -25L216 -23L240 -7L196 -9Z';
  const solid =
    g(surface(fin, 'paint') + stroke('M-245 -40L-212 -53', 6, '#65f2e9'), 0, 0, 1, 0, 1 - stow, 1 - stow) +
    g(
      surface(farWing, 'alloy') +
        surface('M-24 -70L12 -65L8 -38L-11 -40Z', 'metal') +
        g(engine(), 3, -62, 0.78),
      0,
      0,
      1,
      0,
      1,
      bank,
    ) +
    g(surface(hull, 'porcelain'), 0, 0, 1, 0, 1 - ease(stow, 0.03, 0.25)) +
    g(
      '<path d="M-206 6Q-100 36 262 24Q250 46 147 47L-115 33Q-175 26 -206 6Z" fill="url(#paint)"/>' +
        surface(tail, 'wing-near') +
        surface(glass, 'metal') +
        stroke('M209 -24L216 -8', 3.5, 'white') +
        g(
          seq(
            17,
            (i) => `<rect x="${-134 + i * 17}" y="-14" width="8" height="12" rx="3.7" fill="#15439a"/>`,
          ),
          28 * ease(stow, 0, 0.45),
          0,
          1 - ease(stow, 0, 0.45),
          0,
          1,
          1,
        ) +
        '<rect x="166" y="-20" width="15" height="38" rx="5" stroke="#739ade" stroke-width="1.7" fill="none"/>',
      0,
      0,
      1,
      0,
      1 - ease(stow, 0.04, 0.44),
    ) +
    g(
      surface(nearWing, 'alloy') +
        stroke('M-187 164L-153 165L-122 144', 6, '#2560e4') +
        stroke('M-139 146L36 30', 2, '#639ae4') +
        '<path d="M-31 78L-2 53L12 91L-29 91Z" fill="url(#metal)"/>' +
        g(engine(), 2, 103, 1.04),
      0,
      0,
      1,
      0,
      1,
      bank,
    );
  return draft(
    solid,
    [
      hull,
      fin,
      nearWing,
      farWing,
      tail,
      glass,
      'M-36 81H28C49 82 49 127 28 128H-33Q-54 98 -36 81Z',
      'M-121 -8H142',
    ],
    progress,
    'jet',
    4,
  );
}

// 전방 승강타와 후방 추진 프로펠러를 서로 가리지 않게 측면에서 바라본 초기 비행기임
export function biplane(t: number, progress: number) {
  const cloth =
    'M-189 50L28 -48Q33 -51 46 -50L160 -39Q174 -37 163 -32L-48 73Q-57 78 -73 75L-187 60Q-196 58 -189 50Z';
  const ribs = seq(14, (i) =>
    stroke(`M${-181 + i * 16} ${47 - i * 7.2}q65 -1 128 ${27 - i * 0.71}`, 1.65, '#bd79385e'),
  );
  const deck =
    g(surface(cloth, 'wood'), 0, 7) +
    surface(cloth, 'linen') +
    ribs +
    stroke('M-182 52L34 -47L160 -36', 3, '#fffefa');
  const lift = ease(t, 9.82, 10.64);
  const height = 37 + 65 * lift;
  const rudder = 'M-260 -66L-208 -58V6L-260 -2Z';
  const tail = 'M-231 -49L-35 -11L-236 -4M-215 -41L-89 23';
  const spar = 'M-140 23L187 37L227 16L7 7M-116 55L162 72Q206 76 214 56M-73 25L163 72L188 36L210 57L224 15';
  const elevator = 'M142 48L224 6L286 13L202 56Z';
  const nose = surface(elevator, 'wood') + g(surface(elevator, 'linen'), 0, -5);
  const bars: string[] = [];
  const braces = seq(6, (i) => {
    const x = -54 + 43 * i,
      y = 76 - 21 * i;
    const strut = `M${x} ${y}v-${f(height)}`;
    bars.push(strut);
    return (
      (i === 5
        ? ''
        : stroke(
            `M${x} ${y}l43 ${f(-height - 21)}M${x} ${f(y - height)}l43 ${f(height - 21)}`,
            1.8,
            '#8f592693',
          )) +
      stroke(strut, 6, '#9c5228') +
      stroke(strut, 2.8, '#efbe7c')
    );
  });
  const rear = seq(6, (i) => stroke(`M${-186 + 43 * i} ${51 - 19.5 * i}v-${f(height)}`, 5, '#a76730'));
  const motor =
    '<rect x="-70" y="-16" width="84" height="33" rx="6" fill="url(#metal)"/>' +
    seq(5, (i) => stroke('M' + (i * 13 - 57) + ' -23v23', 8, '#21457c'));
  const solid =
    stroke(tail, 5, '#a06427') +
    g(surface(rudder, 'linen'), 23, -12) +
    surface(rudder, 'linen') +
    stroke('M-260 -66V-2L-208 6', 4, '#dd9e54') +
    g(propeller(t, 1, true), -82, -62) +
    deck +
    rear +
    stroke(spar, 5, '#995b27') +
    motor +
    braces +
    g(deck, 0, -height) +
    g(propeller(t, 0, true), -165, -3, 1.18) +
    nose +
    stroke('M191 46V9M244 22V-15', 5, '#995b27') +
    g(nose, 0, -37);
  return draft(
    solid,
    [spar, cloth, elevator, tail, rudder, ...bars, 'M-189 -52L34 -152L169 -139L-54 -26Z'],
    progress,
    'prototype',
    3.2,
  );
}
