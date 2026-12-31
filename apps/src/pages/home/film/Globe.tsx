/*
=============================================================================
파일명: Globe.tsx
경로: apps/src/pages/home/film/Globe.tsx
목적: 대륙과 위도선, 도시 연결 경로를 가진 입체 지구본을 표시함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { ease, mix, unit } from './timing';

type Point = readonly [longitude: number, latitude: number];

const shapes: readonly { name: string; points: readonly Point[] }[] = [
  {
    name: 'europe',
    points: [
      [-11, 36],
      [-9, 43],
      [-5, 48],
      [0, 51],
      [3, 55],
      [8, 58],
      [12, 56],
      [15, 53],
      [18, 54],
      [21, 58],
      [26, 60],
      [31, 57],
      [37, 56],
      [43, 51],
      [48, 49],
      [45, 45],
      [40, 41],
      [35, 39],
      [30, 41],
      [25, 38],
      [21, 36],
      [17, 41],
      [14, 45],
      [9, 44],
      [5, 45],
      [0, 43],
      [-6, 44],
      [-11, 36],
    ],
  },
  {
    name: 'asia',
    points: [
      [35, 40],
      [39, 46],
      [46, 50],
      [53, 54],
      [60, 58],
      [70, 61],
      [79, 58],
      [88, 60],
      [98, 57],
      [107, 55],
      [117, 52],
      [126, 50],
      [137, 51],
      [146, 55],
      [157, 60],
      [169, 63],
      [178, 57],
      [174, 51],
      [164, 47],
      [154, 43],
      [145, 40],
      [140, 35],
      [135, 32],
      [129, 31],
      [126, 37],
      [121, 40],
      [119, 35],
      [121, 30],
      [118, 24],
      [113, 21],
      [108, 20],
      [105, 13],
      [103, 6],
      [100, 1],
      [97, 8],
      [94, 16],
      [91, 20],
      [86, 22],
      [82, 21],
      [78, 24],
      [75, 29],
      [70, 32],
      [63, 33],
      [57, 28],
      [52, 26],
      [48, 31],
      [43, 36],
      [35, 40],
    ],
  },
  {
    name: 'africa',
    points: [
      [-17, 36],
      [-6, 36],
      [4, 37],
      [10, 35],
      [13, 32],
      [19, 31],
      [24, 32],
      [29, 31],
      [33, 27],
      [34, 23],
      [39, 18],
      [43, 12],
      [49, 11],
      [48, 5],
      [44, -2],
      [42, -9],
      [38, -16],
      [36, -23],
      [31, -29],
      [26, -34],
      [21, -35],
      [17, -30],
      [14, -22],
      [11, -12],
      [8, -2],
      [5, 5],
      [-1, 6],
      [-8, 5],
      [-13, 10],
      [-17, 19],
      [-15, 27],
      [-17, 36],
    ],
  },
  {
    name: 'india',
    points: [
      [68, 24],
      [73, 30],
      [78, 32],
      [84, 27],
      [88, 22],
      [85, 17],
      [81, 11],
      [78, 8],
      [75, 15],
      [72, 20],
      [68, 24],
    ],
  },
  {
    name: 'japan',
    points: [
      [130, 31],
      [134, 34],
      [139, 36],
      [143, 42],
      [145, 41],
      [141, 36],
      [137, 33],
      [130, 31],
    ],
  },
  {
    name: 'australia',
    points: [
      [114, -11],
      [120, -14],
      [127, -13],
      [133, -12],
      [139, -16],
      [148, -20],
      [153, -27],
      [149, -34],
      [144, -38],
      [137, -35],
      [130, -33],
      [124, -29],
      [119, -23],
      [114, -19],
      [114, -11],
    ],
  },
];

const routes = [
  { a: [2.4, 48.9] as Point, b: [72.9, 19.1] as Point, at: 0.89 },
  { a: [72.9, 19.1] as Point, b: [103.8, 1.3] as Point, at: 1.66 },
  { a: [103.8, 1.3] as Point, b: [28, -26.2] as Point, at: 2.37 },
  { a: [28, -26.2] as Point, b: [121.5, 31.2] as Point, at: 3.11 },
];

const rad = Math.PI / 180;
const r = 245;
const wrap = (x: number) => ((x + 540) % 360) - 180;

function project(lon: number, lat: number, center: number) {
  const phi = lat * rad;
  const lambda = wrap(lon - center) * rad;
  return {
    x: r * Math.cos(phi) * Math.sin(lambda),
    y: -r * Math.sin(phi),
    depth: Math.cos(phi) * Math.cos(lambda),
  };
}

function line(center: number, type: 'lat' | 'lon', value: number) {
  let d = '';
  let visible = false;
  for (let i = 0; i <= 72; i++) {
    const v = -89 + (i * 178) / 72;
    const p = type === 'lat' ? project(center + v, value, center) : project(center + value, v, center);
    if (p.depth > 0) {
      d += (visible ? 'L' : 'M') + p.x.toFixed(1) + ',' + p.y.toFixed(1);
      visible = true;
    } else visible = false;
  }
  return d;
}

function land(points: readonly Point[], center: number) {
  let polygon = points.map(([lon, lat]) => ({ lon: wrap(lon - center), lat }));
  for (const [bound, keepLeft] of [
    [-89.6, false],
    [89.6, true],
  ] as const) {
    const clipped: { lon: number; lat: number }[] = [];
    let a = polygon[polygon.length - 1];
    for (const b of polygon) {
      const insideA = keepLeft ? a.lon <= bound : a.lon >= bound;
      const insideB = keepLeft ? b.lon <= bound : b.lon >= bound;
      if (insideA !== insideB) {
        const k = (bound - a.lon) / (b.lon - a.lon);
        clipped.push({ lon: bound, lat: mix(a.lat, b.lat, k) });
      }
      if (insideB) clipped.push(b);
      a = b;
    }
    polygon = clipped;
  }
  if (polygon.length < 3) return '';
  const d = polygon.map(({ lon, lat }) => {
    const p = project(center + lon, lat, center);
    return [p.x, p.y];
  });
  const midpoint = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const point = (p: number[]) => p[0].toFixed(1) + ',' + p[1].toFixed(1);
  let path = 'M' + point(midpoint(d[d.length - 1], d[0]));
  for (let i = 0; i < d.length; i++) {
    path += 'Q' + point(d[i]) + ' ' + point(midpoint(d[i], d[(i + 1) % d.length]));
  }
  return path + 'Z';
}

function vec([lon, lat]: Point) {
  const p = lat * rad;
  const q = lon * rad;
  return [Math.cos(p) * Math.cos(q), Math.cos(p) * Math.sin(q), Math.sin(p)];
}

function route(a: Point, b: Point, center: number, progress: number) {
  const u = vec(a);
  const v = vec(b);
  const arc = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1] + u[2] * v[2])));
  const s = Math.sin(arc);
  let d = '';
  let open = false;
  const steps = Math.ceil(48 * progress);
  for (let i = 0; i <= steps; i++) {
    const f = (i / Math.max(1, steps)) * progress;
    const a0 = s < 1e-6 ? 1 - f : Math.sin((1 - f) * arc) / s;
    const a1 = s < 1e-6 ? f : Math.sin(f * arc) / s;
    const x = a0 * u[0] + a1 * v[0];
    const y = a0 * u[1] + a1 * v[1];
    const z = a0 * u[2] + a1 * v[2];
    const p = project(Math.atan2(y, x) / rad, Math.atan2(z, Math.hypot(x, y)) / rad, center);
    if (p.depth <= 0) {
      open = false;
      continue;
    }
    // 양쪽 도시를 고정하고 경로 가운데만 지표면 위로 들어 올림
    const lift = (b[1] < 0 ? -1 : 1) * 28 * Math.sin(f * Math.PI);
    d += (open ? 'L' : 'M') + p.x.toFixed(1) + ',' + (p.y - lift).toFixed(1);
    open = true;
  }
  return d;
}

export function Globe({ t }: { t: number }) {
  const center = 42 + 9.4 * t;
  const reveal = ease(t, 0, 0.7);
  const pulse = 1 + 0.006 * Math.sin(t * 0.8);

  return (
    <g transform={'scale(' + reveal * pulse + ')'} opacity={reveal}>
      <defs>
        <radialGradient id="data-globe-ocean" cx=".29" cy=".22" r=".82">
          <stop stopColor="#e0f8ff" />
          <stop offset=".24" stopColor="#9bdafa" />
          <stop offset=".57" stopColor="#4a95e4" />
          <stop offset=".83" stopColor="#2861bd" />
          <stop offset="1" stopColor="#10295f" />
        </radialGradient>
        <linearGradient id="data-globe-land" x1="0" y1="-.8" x2=".9" y2=".7">
          <stop stopColor="#75d7fa" />
          <stop offset=".27" stopColor="#348de7" />
          <stop offset=".66" stopColor="#2063ce" />
          <stop offset="1" stopColor="#123d98" />
        </linearGradient>
        <radialGradient id="data-globe-glass" cx=".27" cy=".12" r=".9">
          <stop stopColor="white" stopOpacity=".32" />
          <stop offset=".38" stopColor="#d4f5ff" stopOpacity=".1" />
          <stop offset=".8" stopColor="#c9ebff" stopOpacity=".02" />
          <stop offset="1" stopColor="#061849" stopOpacity=".45" />
        </radialGradient>
        <radialGradient id="data-globe-rim">
          <stop offset=".79" stopColor="#65cfff" stopOpacity="0" />
          <stop offset=".93" stopColor="#62ceff" stopOpacity=".12" />
          <stop offset="1" stopColor="#32a8ff" stopOpacity=".58" />
        </radialGradient>
        <clipPath id="data-globe-clip">
          <circle r={r} />
        </clipPath>
      </defs>

      <circle r={r + 10} fill="url(#data-globe-rim)" />
      <circle r={r + 1.3} fill="#90dfff" fillOpacity=".12" stroke="#b0efff" strokeOpacity=".36" />
      <g clipPath="url(#data-globe-clip)">
        <circle r={r} fill="url(#data-globe-ocean)" />
        <g fill="none" stroke="#e0f7ff" strokeWidth=".82" strokeOpacity=".34">
          {[-60, -30, 0, 30, 60].map(lat => (
            <path key={'lat' + lat} d={line(center, 'lat', lat)} />
          ))}
          {[-72, -48, -24, 0, 24, 48, 72].map(lon => (
            <path key={'lon' + lon} d={line(center, 'lon', lon)} />
          ))}
        </g>
        <g
          fill="url(#data-globe-land)"
          stroke="#b9edff"
          strokeWidth=".9"
          strokeOpacity=".68"
          strokeLinejoin="round"
        >
          {shapes.map(shape => (
            <path key={shape.name} d={land(shape.points, center)} />
          ))}
        </g>
        {routes.map(({ a, b, at }, i) => {
          const progress = ease(t, at, at + 0.82);
          if (!progress) return null;
          const target = project(b[0], b[1], center);
          return (
            <g key={'route' + i} fill="none" stroke="#e1ffff" strokeLinecap="round">
              <path d={route(a, b, center, progress)} strokeWidth="2.45" strokeOpacity=".95" />
              {progress > 0.91 && target.depth > 0 && (
                <g
                  transform={'translate(' + target.x + ' ' + target.y + ')'}
                  opacity={unit((progress - 0.91) * 12)}
                >
                  <circle r="10" fill="#1855e9" fillOpacity=".75" strokeWidth="1.8" strokeOpacity=".92" />
                  <circle r="4.1" fill="#f4ffff" stroke="none" />
                </g>
              )}
            </g>
          );
        })}
        <circle r={r} fill="url(#data-globe-glass)" />
        <ellipse
          cx="-84"
          cy="-169"
          rx="101"
          ry="38"
          fill="white"
          opacity=".045"
          transform="rotate(-32 -84 -169)"
        />
      </g>
      <circle r={r} fill="none" stroke="#dcf8ff" strokeOpacity=".7" strokeWidth="1.4" />
      <path
        d={'M-151,-178A245 245 0 0 1 153,-172'}
        fill="none"
        stroke="white"
        strokeOpacity=".52"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d={'M-170,166A245 245 0 0 0 170,166'}
        fill="none"
        stroke="#99dfff"
        strokeOpacity=".3"
        strokeWidth="1"
      />
    </g>
  );
}
