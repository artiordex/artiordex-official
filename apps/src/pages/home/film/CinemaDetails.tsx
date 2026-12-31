/*
=============================================================================
파일명: CinemaDetails.tsx
경로: apps/src/pages/home/film/CinemaDetails.tsx
목적: 실사풍 장면의 도로와 건물, 반도체 배선에 맞춰 빛을 움직임
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-27
=============================================================================
*/
import { ease, sequence, unit } from './timing';

const roads = [
  'M667 482 C559 578 659 656 862 959',
  'M850 963 C650 678 569 573 675 487',
  'M5 409 Q458 402 704 446',
];
const links = [
  'M597 236 Q676 175 795 364',
  'M795 364 Q952 115 1061 356',
  'M1061 356 Q1134 242 1225 136',
  'M1061 356 Q1253 149 1395 288',
  'M1395 288 Q1496 113 1535 209',
  'M795 364 Q1101 319 1395 288',
];
const cities = [
  [597, 236],
  [795, 364],
  [1061, 356],
  [1225, 136],
  [1395, 288],
  [1535, 209],
];
export function CityFlow({ t }: { t: number }) {
  return (
    <g>
      <defs>
        <radialGradient id="cf-sun">
          <stop stopColor="#fff3ca" stopOpacity=".92" />
          <stop offset=".12" stopColor="#ffd296" stopOpacity=".52" />
          <stop offset="1" stopColor="#ffc49b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cf-link" x2="1" y2="0">
          <stop stopColor="#38a8ff" />
          <stop offset=".52" stopColor="#bcf9ff" />
          <stop offset="1" stopColor="#50a9ff" />
        </linearGradient>
      </defs>
      <ellipse
        cx="1563"
        cy="247"
        rx={203 + 93 * Math.sin(t)}
        ry={165 + 57 * Math.sin(t)}
        fill="url(#cf-sun)"
        opacity=".63"
      />
      {roads.map((d, i) => (
        <g key={i} fill="none" stroke={i === 0 ? '#fb7b54' : '#fff3c8'} strokeLinecap="round" opacity=".86">
          <path
            d={d}
            pathLength="1"
            strokeDasharray=".018 .07 .04 .18 .012 .19"
            strokeDashoffset={-t * (i === 2 ? 0.076 : 0.188)}
            strokeWidth={i === 2 ? 1.6 : 3.3}
          />
          <path
            d={d}
            pathLength="1"
            strokeDasharray=".042 .26 .01 .11"
            strokeDashoffset={-t * 0.146}
            strokeWidth="7"
            opacity=".24"
          />
        </g>
      ))}
      {links.map((d, i) => {
        const start = 0.42 + i * 0.31;
        const reveal = ease(t, start, start + 1.01);
        const pulse = ease(t, start + 0.24, start + 1.83);
        return (
          <g key={i} fill="none" opacity={reveal}>
            <path
              d={d}
              stroke="url(#cf-link)"
              strokeWidth="1.8"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - reveal}
              opacity=".89"
            />
            <path
              d={d}
              stroke="#2abfff"
              strokeWidth="6"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - reveal}
              opacity=".16"
            />
            <path
              d={d}
              stroke="white"
              strokeWidth="3.5"
              pathLength="1"
              strokeDasharray=".125 1.15"
              strokeDashoffset={-pulse}
              opacity={Math.sin(pulse * Math.PI)}
            />
          </g>
        );
      })}
      {cities.map(([x, y], i) => {
        const p = unit((t - 0.6 - i * 0.355) / 0.78);
        return (
          <g key={i} transform={`translate(${x} ${y})`} opacity={ease(p, 0, 0.36)}>
            <ellipse rx="13" ry="7" stroke="#b9edff" fill="#1087ff" fillOpacity=".27" strokeWidth="1.5" />
            <ellipse
              rx={14 + 35 * p}
              ry={7 + 20 * p}
              stroke="#ceffff"
              strokeWidth="2"
              opacity={1 - p}
              fill="none"
            />
            <path d="M0 1v-13" stroke="white" strokeWidth="3" />
          </g>
        );
      })}
    </g>
  );
}

const circuits = [
  'M277 496L370 396H541',
  'M305 524L397 424H543',
  'M351 562L456 457H578',
  'M375 585L464 479H592L616 469',
  'M242 689L609 531L651 509',
  'M355 814L757 566',
  'M584 966L667 815V755L827 637',
  'M283 196L413 195L485 248H586L644 284',
  'M272 237L421 236L466 278H546L584 302',
  'M927 -6L939 38V131',
  'M998 -5V34L1057 61V100',
  'M1502 -4L1305 115V179',
  'M1618 0L1391 144V235',
  'M1681 80L1454 217V267',
  'M1700 570L1558 561L1505 527',
  'M1684 711L1395 522',
  'M1673 794L1351 553',
  'M1510 954L1437 899V814L1210 666',
];
export function ChipFlow({ t }: { t: number }) {
  const activity = ease(t, 0.02, 1.2);
  const pulse = Math.sin(Math.PI * ease(t, 1.22, 3.56));
  const slit = 1690 - 1520 * ease(t, 0.22, 3.41);
  return (
    <g opacity={activity}>
      <defs>
        <linearGradient id="cf-streak">
          <stop stopColor="#4caaef" stopOpacity="0" />
          <stop offset=".55" stopColor="#a9f7ff" stopOpacity=".42" />
          <stop offset="1" stopColor="#2d94ff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="cf-silicon">
          <path d="M617 312L1105 102L1574 359L1067 634Z" />
        </clipPath>
        <radialGradient id="cf-die">
          <stop stopColor="#dafcff" stopOpacity=".54" />
          <stop offset=".46" stopColor="#00c6ff" stopOpacity=".41" />
          <stop offset="1" stopColor="#173ffd" stopOpacity="0" />
        </radialGradient>
      </defs>
      {circuits.map((d, i) => {
        const p = (t * (0.67 + 0.046 * (i % 4)) + i * 0.178) % 1;
        return (
          <g key={i} fill="none" strokeLinejoin="round" opacity={Math.sin(Math.PI * p) * 0.97}>
            <path
              d={d}
              pathLength="1"
              stroke="#14caff"
              strokeWidth="11"
              strokeDasharray=".32 1.2"
              strokeDashoffset={0.32 - 1.32 * p}
              opacity=".25"
            />
            <path
              d={d}
              pathLength="1"
              stroke="#adf7ff"
              strokeWidth="3.1"
              strokeDasharray=".26 1.2"
              strokeDashoffset={0.26 - 1.26 * p}
            />
          </g>
        );
      })}
      <g clipPath="url(#cf-silicon)">
        <path d="M953 332L1114 259L1258 344L1100 419Z" fill="#59dfff" opacity={pulse * 0.38} />
        {sequence(5).map(i => {
          const p = (t * 1.15 + i * 0.2) % 1;
          return (
            <path
              key={i}
              d="M-141 -5L16 -81L150 3L-2 78Z"
              transform={`translate(1103 337) scale(${1 + p * 2.15})`}
              stroke="#85e8ff"
              strokeWidth={1.8 - p}
              opacity={Math.sin(p * Math.PI) * 0.5}
              fill="none"
            />
          );
        })}
        <ellipse cx="1102" cy="341" rx="403" ry="248" fill="url(#cf-die)" opacity={pulse} />
        <rect x={slit} width="294" y="-440" height="1288" transform="skewX(26)" fill="url(#cf-streak)" />
      </g>
    </g>
  );
}
