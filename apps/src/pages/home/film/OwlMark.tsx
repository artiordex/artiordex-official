/*
=============================================================================
파일명: OwlMark.tsx
경로: apps/src/pages/home/film/OwlMark.tsx
목적: 공식 심벌의 벡터 윤곽을 비행 자세로 연결하고 날개깃과 눈의 움직임을 그림
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { memo } from 'react';

import { type Pose, wing, windowAt } from './flight';
import { ease, mix, sequence } from './timing';

export const Plumage = memo(function Plumage() {
  return (
    <defs>
      <linearGradient id="fl-body" gradientUnits="userSpaceOnUse" x1="493" y1="166" x2="780" y2="1074">
        <stop stopColor="#123bee" />
        <stop offset=".5" stopColor="#007ff8" />
        <stop offset="1" stopColor="#00c7ed" />
      </linearGradient>
      <linearGradient id="fl-flight" x2="0" y2="1">
        <stop stopColor="#316aff" />
        <stop offset=".25" stopColor="#0f46e7" />
        <stop offset=".73" stopColor="#018fff" />
        <stop offset="1" stopColor="#77faff" />
      </linearGradient>
      <linearGradient id="fl-tips" x2=".15" y2="1">
        <stop stopColor="#d2fcff" />
        <stop offset=".21" stopColor="#55eaff" />
        <stop offset=".51" stopColor="#148cff" />
        <stop offset="1" stopColor="#0b38dc" />
      </linearGradient>
      <linearGradient id="fl-base" x2="0" y2="1">
        <stop stopColor="#79f5ff" />
        <stop offset=".34" stopColor="#158dff" />
        <stop offset=".76" stopColor="#1140de" />
        <stop offset="1" stopColor="#05afff" />
      </linearGradient>
      <linearGradient id="fl-vane" x2=".04" y2="1">
        <stop stopColor="#0362ed" />
        <stop offset=".55" stopColor="#0646ce" />
        <stop offset="1" stopColor="#4be2ff" />
      </linearGradient>
      <linearGradient id="fl-cover" x2=".12" y2="1">
        <stop stopColor="#87faff" />
        <stop offset=".17" stopColor="#1cc9ff" />
        <stop offset=".55" stopColor="#0f73ff" />
        <stop offset="1" stopColor="#123bd2" />
      </linearGradient>
      <linearGradient id="fl-glint" gradientUnits="userSpaceOnUse" x1="250" x2="1950">
        <stop stopColor="#c6ffff" stopOpacity="0" />
        <stop offset=".6" stopColor="#59eaff" stopOpacity=".45" />
        <stop offset="1" stopColor="#fff" />
      </linearGradient>
    </defs>
  );
});

// 각 깃의 바깥쪽 끝과 휘어진 뒤쪽 가장자리를 어깨 기준 좌표로 정의함
const feathers = [
  [585, 377, 118, 330],
  [855, 377, 338, 322],
  [1115, 338, 522, 283],
  [1365, 260, 689, 242],
  [1590, 145, 821, 173],
  [1770, -11, 965, 90],
  [1890, -213, 1071, -22],
  [1950, -465, 1110, -146],
];

function Wing({ t, side, body }: { t: number; side: number; body: Pose }) {
  const coord = wing(t, side, body);
  const p = (x: number, y: number) => {
    const v = coord(x, y);
    return (side * v.x).toFixed(1) + ' ' + v.y.toFixed(1);
  };
  // 긴 날개깃 아래에 짧은 덮깃을 겹쳐 접힐 때도 날개 뿌리가 몸에 붙어 있게 함
  const leading = `M${p(0, -77)} C${p(340, -139)} ${p(597, -312)} ${p(1010, -274)}
 C${p(1378, -233)} ${p(1690, -292)} ${p(1950, -465)}`;
  return (
    <g transform={`scale(${side} 1)`}>
      <path
        d={`${leading} Q${p(1411, 70)} ${p(906, 213)} Q${p(355, 398)} ${p(0, 208)}Z`}
        fill="url(#fl-base)"
      />
      {feathers.map(([x, y, base, edge], i) => {
        const bottom = base * 0.63;
        const shoulder = p(bottom * 0.28, 40);
        const outline = `M${shoulder} Q${p(x * 0.55, Math.min(-234, y - 103))} ${p(x, y)}
     Q${p(x * 0.87, y + Math.min(208, 69 + i * 25))} ${p(base, edge)}
     Q${p(bottom, edge - 12)} ${shoulder}Z`;
        return (
          <g key={i}>
            <path
              d={outline}
              fill={i === 7 ? 'url(#fl-tips)' : 'url(#fl-vane)'}
              stroke="#9bf5ff"
              strokeOpacity=".46"
              strokeWidth="2.6"
            />
            <path
              d={`M${p(base * 0.7, edge - 61)} Q${p(x * 0.84, y + 22 + i * 24)} ${p(x - 27, y + 7)}`}
              stroke="url(#fl-glint)"
              strokeWidth="4"
              fill="none"
            />
          </g>
        );
      })}
      <path
        d={`${leading} C${p(1588, -111)} ${p(1330, -184)} ${p(1006, -104)}
     C${p(652, -8)} ${p(370, 351)} ${p(0, 216)}Z`}
        fill="url(#fl-cover)"
      />
      <path d={leading} fill="none" stroke="#bcfbff" strokeWidth="5" strokeOpacity=".95" />
      <path
        d={`M${p(0, 40)} C${p(499, 3)} ${p(683, -317)} ${p(1264, -243)}
     C${p(734, -200)} ${p(728, -106)} ${p(468, 77)} Q${p(240, 205)} ${p(0, 120)}Z`}
        fill="#0830be"
        opacity=".32"
      />
      {sequence(4).map(i => (
        <path
          key={i}
          fill="none"
          stroke="#a3fdff"
          strokeOpacity=".45"
          strokeWidth={i === 0 ? 4 : 2}
          d={`M${p(125, 90 + 30 * i)} C${p(571, 78 + i * 12)} ${p(650, -276 + i * 16)} ${p(1330 - i * 78, -228 + i * 18)}`}
        />
      ))}
    </g>
  );
}

// 정지 자세는 public/images/artiordex-owl.svg의 원래 좌표를 그대로 사용함
function Body({ t, body }: { t: number; body: Pose }) {
  const f = body.flight;
  const pt = (a: number, b: number, c: number, d: number) => mix(a, c, f) + ' ' + mix(b, d, f);
  const outline = `M374 174 Q433 247 516 257 C610 193 742 193 836 257 Q919 247 978 174
  C1001 234 991 290 952 335 C1015 418 1002 507 953 581
  L${pt(760, 872, 832, 802)}
  C${pt(698, 966, 793, 874)} ${pt(720, 1022, 777, 907)} ${pt(809, 1082, 805, 969)}
  C${pt(779, 1090, 770, 975)} ${pt(732, 1093, 702, 954)} ${pt(668, 1093, 676, 929)}
  C${pt(593, 1093, 651, 954)} ${pt(563, 1059, 587, 975)} ${pt(563, 996, 547, 969)}
  C${pt(477, 1090, 576, 916)} ${pt(330, 1125, 554, 866)} ${pt(172, 1082, 518, 804)}
  C${pt(239, 1037, 477, 725)} ${pt(253, 963, 426, 646)} ${pt(266, 852, 399, 581)}
  C${pt(280, 731, 392, 568)} ${pt(321, 635, 390, 564)} ${pt(402, 565, 389, 562)}
  C${pt(344, 501, 347, 485)} 340 413 400 335 C361 290 351 234 374 174Z`;
  const blink = Math.max(
    ...[1.1, 2.56, 18.7, 23.61].map(at => windowAt(t, at, at + 0.09, at + 0.112, at + 0.235)),
  );
  const gaze = windowAt(t, 1.3, 1.74, 3.24, 3.88);
  const eyesX = gaze * 16 + body.bank * 0.48;
  const eyesY = -gaze * 10 - 6 * windowAt(t, 12, 13, 15.3, 16);
  return (
    <g transform="translate(-676 -570)">
      <path d={outline} fill="url(#fl-body)" />
      {f > 0 && (
        <path
          d={outline}
          fill="url(#fl-flight)"
          opacity={f}
          stroke="#9cedff"
          strokeOpacity=".52"
          strokeWidth="3"
        />
      )}
      <path
        fill="white"
        d="M531 638 C473 638 409 741 409 832 C409 881 431 912 466 912 C524 912 598 801 598 716 C598 665 571 638 531 638Z"
        transform={`translate(${f * 545} ${f * 403}) scale(${1 - f * 0.83} ${1 - f * 0.52})`}
        opacity={1 - f}
      />
      <path
        fill="#fff"
        d="M540 560 A114 114 0 1 1 622 525 Q660 566 676 631 Q694 573 730 525 A114 114 0 1 1 818 560 L663 797 C701 654 628 563 540 560Z"
      />
      {[540, 812].map(cx => (
        <g key={cx} transform={`translate(${cx + eyesX} ${446 + eyesY}) scale(1 ${1 - blink * 0.94})`}>
          <circle r="62" fill="#061b4c" />
          <circle cx="-17" cy="-22" r="12" fill="#a6f7ff" opacity={f * 0.9} />
        </g>
      ))}
    </g>
  );
}

export function OwlMark({ t, body }: { t: number; body: Pose }) {
  return (
    <g transform={`translate(${body.x} ${body.y}) rotate(${body.bank}) scale(${body.scale})`}>
      {body.spread > 0 && (
        <g opacity={ease(body.spread, 0, 0.2)}>
          <Wing t={t} side={-1} body={body} />
          <Wing t={t} side={1} body={body} />
        </g>
      )}
      <Body t={t} body={body} />
    </g>
  );
}
