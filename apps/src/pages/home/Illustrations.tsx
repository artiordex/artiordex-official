/*
=============================================================================
파일명: Illustrations.tsx
경로: apps/src/pages/home/Illustrations.tsx
목적: 인물 일러스트와 입체 아이콘으로 수집·검토·협업 과정을 표현함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-26
=============================================================================
*/
import type { ReactNode } from 'react';

import { gearOutline } from './gearOutline';

type Scene = 'collect' | 'automate' | 'connect';

const paints = {
  blue: ['#72b2ff', '#2661f9', '#2354d1'],
  grape: ['#a499f6', '#6957d8', '#5546b6'],
  mint: ['#64d9c6', '#12aa97', '#02a481'],
  coral: ['#ffb876', '#ff6450', '#e94e42'],
  paper: ['#fff', '#f1f6ff', '#b2cbff'],
};

type Paint = keyof typeof paints;

export function IllustrationPaints() {
  return (
    <svg className="illustration-paints" width="0" height="0" aria-hidden="true">
      <defs>
        {Object.entries(paints).map(([name, [light, dark]]) => (
          <linearGradient key={name} id={'art-' + name} x2=".6" y2="1">
            <stop stopColor={light} />
            <stop offset="1" stopColor={dark} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}

// 외곽의 좌표와 각도는 고정하고 안쪽 요소에만 부유 동작을 적용함
function Float({
  x,
  y,
  angle = 0,
  size = 1,
  delay = 0,
  children,
}: {
  x: number;
  y: number;
  angle?: number;
  size?: number;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="float" style={{ animationDelay: -delay + 's' }}>
        <g transform={`rotate(${angle})`}>{children}</g>
      </g>
    </g>
  );
}

function Tile({ tone, children }: { tone: Paint; children: ReactNode }) {
  return (
    <g transform="skewY(-5) scale(1 .94)" className="raised">
      <rect x="-40" y="-34" width="84" height="84" rx="21" fill={paints[tone][2]} />
      <rect
        x="-42"
        y="-42"
        width="84"
        height="84"
        rx="21"
        fill={`url(#art-${tone})`}
        stroke="white"
        strokeOpacity=".45"
        strokeWidth="2"
      />
      {children}
    </g>
  );
}

function Trail({ path, delay = 0 }: { path: string; delay?: number }) {
  return (
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      <path d={path} strokeWidth="2.5" strokeOpacity=".45" strokeDasharray="4 10" />
      <path
        className="trail-signal"
        d={path}
        pathLength="100"
        strokeWidth="8"
        strokeDasharray=".5 99.5"
        style={{ animationDelay: -delay + 's' }}
      />
    </g>
  );
}

function Mail() {
  return (
    <Tile tone="coral">
      <rect x="-25" y="-17" width="50" height="35" rx="6" fill="white" />
      <path d="m-24 -13 21 16q3 2 6 0l21 -16" fill="none" stroke="#ff8262" strokeWidth="4" />
    </Tile>
  );
}

function Chat() {
  return (
    <g className="raised">
      <path d="M-48 -15Q-48 -32 -30 -32H32Q49 -32 49 -15V12Q49 30 32 30H-6L-30 45V30Q-48 30 -48 12Z" fill="#9bb6ff" />
      <path
        d="M-50 -21Q-50 -38 -32 -38H30Q47 -38 47 -21V6Q47 24 30 24H-10L-33 39V24Q-50 24 -50 6Z"
        fill="url(#art-paper)"
      />
      {[-21, 0, 21].map(x => (
        <circle key={x} cx={x} cy="-7" r="6" fill="#6389ff" />
      ))}
    </g>
  );
}

function IncomingSheet({ from }: { from: 'mail' | 'file' }) {
  return (
    <g className={'incoming from-' + from}>
      <rect x="-14" y="-17" width="29" height="37" rx="4" fill="#97b8f9" />
      <rect x="-16" y="-20" width="29" height="37" rx="4" fill="white" />
      <path
        d="M-9 -10H6M-9 -2H6M-9 6H0"
        stroke={from === 'mail' ? '#ff9064' : '#4796ff'}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

function Collect() {
  return (
    <>
      <Trail path="M112 394C-10 378 13 179 151 147S225 271 296 294" />
      <Trail path="M371 65C535 -8 801 105 731 338Q703 437 547 392" delay={1.8} />
      <IncomingSheet from="file" />
      <IncomingSheet from="mail" />
      <Float x={137} y={144} angle={-16}>
        <Tile tone="mint">
          <path
            fill="none"
            stroke="white"
            strokeWidth="5"
            strokeLinejoin="round"
            d="M-21 -20H21V20H-21ZM-21 -6H21M-21 7H21M-6 -6V20"
          />
        </Tile>
      </Float>
      <Float x={703} y={126} angle={18} size={0.96} delay={3}>
        <Tile tone="grape">
          <path fill="white" d="M-17 16C-34 13 -32 -10 -17 -10C-14 -28 13 -28 17 -9C35 -6 30 16 17 16Z" />
          <path
            d="M0 17V-7M-8 1L0 -7L8 1"
            fill="none"
            stroke="#9765fb"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Tile>
      </Float>
      <Float x={336} y={59} angle={15} size={0.77} delay={1.5}>
        <Mail />
      </Float>
      <Float x={733} y={376} angle={-7} size={0.83} delay={2}>
        <Chat />
      </Float>
      <image href="./images/official/collect.webp" x="130" y="99" width="535" height="460" />
      <Float x={101} y={421} angle={-12} delay={1}>
        <g className="raised">
          <path d="M-35 -57H9L38 -28V48Q38 58 28 58H-29Q-39 58 -39 48V-47Z" fill="#abc1ff" />
          <path d="M-29 -58H7L33 -31V42Q33 51 24 51H-32Q-42 51 -42 41V-47Q-42 -58 -29 -58" fill="url(#art-paper)" />
          <path d="M7 -58V-40Q7 -31 16 -31H33" fill="#a3c4ff" />
          <path d="M-23 -12H16M-23 2H16M-23 16H3" stroke="#5198ff" strokeWidth="6" strokeLinecap="round" />
        </g>
      </Float>
    </>
  );
}

const gears = [
  { tone: 'blue', outline: gearOutline(10), offset: 0 },
  { tone: 'grape', outline: gearOutline(7), offset: 77 },
] as const;

function GearPair() {
  return (
    <g className="raised" transform="translate(98 151) rotate(-43)">
      {gears.map(({ tone, outline, offset }) => (
        <g key={tone} transform={`translate(${offset} 0)`}>
          <defs>
            <path id={'gear-' + tone} d={outline} fillRule="evenodd" />
          </defs>
          <g transform="translate(-1.8 4)">
            <use className={offset ? 'cog reverse' : 'cog'} href={'#gear-' + tone} fill={paints[tone][2]} />
          </g>
          <g className={offset ? 'cog reverse' : 'cog'}>
            <use href={'#gear-' + tone} fill={`url(#art-${tone})`} stroke="#ffffff55" strokeWidth="0.9" />
          </g>
        </g>
      ))}
    </g>
  );
}

function Automate() {
  return (
    <>
      <Trail path="M245 479C60 540 -10 181 138 105S375 152 433 221" />
      <Trail path="M554 96C733 33 832 393 637 451" delay={2} />
      <GearPair />
      <Float x={317} y={65} angle={12} size={0.69} delay={2}>
        <Tile tone="coral">
          <path fill="white" d="M-1 -24H18L4 -4H19L-11 27L-5 6H-20Z" />
        </Tile>
      </Float>
      <Float x={710} y={156} angle={18} delay={1}>
        <Tile tone="paper">
          <circle r="27" fill="#7859fa" />
          <path d="M0 -16V1L11 9" stroke="white" fill="none" strokeWidth="6" strokeLinecap="round" />
        </Tile>
      </Float>
      <image href="./images/official/automate.webp" x="137" y="103" width="528" height="455" />
      <circle cx="384" cy="419" r="20" className="press" fill="none" stroke="#32d28a" strokeWidth="3" />
      <Float x={704} y={427} angle={-11} delay={3} size={0.91}>
        <Tile tone="mint">
          <path
            d="M-21 0 -7 13 20 -15"
            fill="none"
            stroke="#fff"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Tile>
      </Float>
    </>
  );
}

const tools = [
  { id: 'kpick', x: 90, y: 303, angle: -11, size: 0.9 },
  { id: 'kdq', x: 188, y: 97, angle: -15, size: 1 },
  { id: 'kdoc', x: 401, y: 60, angle: 12, size: 0.84 },
  { id: 'kflow', x: 626, y: 102, angle: 19, size: 1.08 },
  { id: 'kmotion', x: 722, y: 319, angle: -10, size: 0.9 },
];

function Connect() {
  return (
    <>
      <Trail path="M187 445C16 393 88 121 188 97Q280 63 401 60Q577 55 626 102C790 178 731 402 618 453" />
      <image href="./images/official/connect-front.webp" x="154" y="130" width="500" height="431" />
      {tools.map(({ id, x, y, angle, size }, i) => (
        <Float key={id} x={x} y={y} angle={angle} size={size} delay={i * 1.3}>
          <circle className="link-pulse" r="59" fill="currentColor" style={{ animationDelay: i * 0.8 + 0.85 + 's' }} />
          <Tile tone="paper">
            <image href={`./images/products/${id}.svg`} x="-29" y="-29" width="58" height="58" />
          </Tile>
        </Float>
      ))}
    </>
  );
}

const artwork = { collect: Collect, automate: Automate, connect: Connect };

export function Illustration({ scene }: { scene: Scene }) {
  const Drawing = artwork[scene];
  return (
    <svg viewBox="0 0 800 600" aria-hidden="true" className="illustration">
      <ellipse cx="414" cy="548" rx="294" ry="22" fill="currentColor" opacity=".08" />
      <Drawing />
    </svg>
  );
}
