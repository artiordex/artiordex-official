/*
=============================================================================
파일명: Paint.tsx
경로: apps/src/pages/home/film/Paint.tsx
목적: 필름의 유리, 금속, 빛과 종이 재질 및 반복 도형을 정의함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { memo } from 'react';
import { sequence } from './timing';

const finishes = {
  steel: ['#f5fbff', '#9ab2d7', '#f9fdff', '#bfcde1', '#7595ba'],
  rim: ['#6c8cbf', '#f4fcff', '#7592b7', '#28487a', '#e1edff'],
  cobalt: ['#77dfff', '#306cf8', '#134fff', '#1130c4'],
  edge: ['#0731b9', '#91d6ff', '#216aff', '#06239a', '#37caff'],
  flow: ['#356aff00', '#458aff', '#68eaff', '#275eff', '#355eff00'],
  paper: ['#ffffff', '#fafcff', '#dbe9ff'],
  night: ['#0f2c68', '#05183d', '#081229'],
  sheen: ['#ffffff00', '#e9fbff99', '#ffffff00'],
};
export const Paint = memo(function Paint() {
  return (
    <defs>
      {Object.entries(finishes).map(([id, stops]) => (
        <linearGradient key={id} id={'bf-' + id} x2="1" y2={['rim', 'edge', 'flow'].includes(id) ? '0' : '1'}>
          {stops.map((color, i) => (
            <stop key={i} offset={i / (stops.length - 1)} stopColor={color} />
          ))}
        </linearGradient>
      ))}
      <linearGradient id="bf-glass" x2=".82" y2="1">
        <stop stopColor="#f9fdff" stopOpacity=".94" />
        <stop offset=".48" stopColor="#96ceff" stopOpacity=".52" />
        <stop offset="1" stopColor="#3f77ff" stopOpacity=".75" />
      </linearGradient>
      <radialGradient id="bf-blue-haze">
        <stop stopColor="#74aeff" stopOpacity=".58" />
        <stop offset="1" stopColor="#9ecaff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="bf-dark-haze">
        <stop stopColor="#174cc9" stopOpacity=".66" />
        <stop offset="1" stopColor="#0e3998" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="bf-light">
        <stop stopColor="#fff" />
        <stop offset=".12" stopColor="#80edff" />
        <stop offset=".31" stopColor="#1b86ff" stopOpacity=".65" />
        <stop offset="1" stopColor="#2072ff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="bf-sphere" cx=".3" cy=".22" r=".8">
        <stop stopColor="#b6f7ff" />
        <stop offset=".22" stopColor="#4bb9ff" />
        <stop offset=".69" stopColor="#174aff" />
        <stop offset="1" stopColor="#1024aa" />
      </radialGradient>
      <pattern id="bf-grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M0 40V0H40" fill="none" stroke="#6cb4ff" strokeWidth="1.25" />
        <circle r="1.6" fill="#c5f9ff" />
      </pattern>
      <g id="bf-point">
        <circle r="54" fill="url(#bf-light)" />
        <circle r="15" fill="url(#bf-sphere)" stroke="#edfaff" strokeWidth="2" />
      </g>
      <g id="bf-signal">
        <circle r="32" fill="url(#bf-light)" />
        <circle r="4" fill="white" />
      </g>
      <g id="bf-halo" fill="none" stroke="currentColor">
        <circle r="270" strokeWidth=".8" />
        <circle r="258" strokeWidth="5" strokeDasharray="1 6" />
        {sequence(12).map(i => (
          <path key={i} transform={`rotate(${i * 30})`} d="M0 -251V-263" strokeWidth="2" />
        ))}
      </g>
      <g id="bf-sheet">
        <path
          d="M-87 -132H47L101 -78V118Q101 135 84 135H-87Q-104 135 -104 118V-115Q-104 -132 -87 -132Z"
          fill="url(#bf-paper)"
          stroke="#fff"
          strokeWidth="3"
        />
        <path d="M47 -132V-92Q47 -78 62 -78H101" fill="#9dbfff" />
        <rect x="-76" y="-97" width="57" height="10" rx="5" fill="#215cff" />
        <path
          d="M-76 -61H74M-76 -41H38M-76 85H62M-76 103H10"
          stroke="#9eb9e8"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
      <g id="bf-chart">
        <path d="M-76 49L-45 12L-13 28L25 -7L46 3L76 -26V62H-76Z" fill="url(#bf-glass)" />
        <path
          d="M-76 49L-45 12L-13 28L25 -7L46 3L76 -26"
          fill="none"
          stroke="#2252ff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g id="bf-report">
        <use href="#bf-sheet" />
        <use href="#bf-chart" />
      </g>
      <g id="bf-bars">
        {[36, 62, 48, 79, 94].map((h, i) => (
          <rect
            key={i}
            x={i * 30 - 72}
            y={64 - h}
            width="20"
            height={h}
            rx="4"
            fill={i === 4 ? '#1d53ff' : '#85b6ff'}
          />
        ))}
      </g>
      <filter id="bf-shadow" x="-50%" y="-50%" width="200%" height="230%">
        <feDropShadow dx="0" dy="17" stdDeviation="16" floodColor="#153879" floodOpacity=".2" />
      </filter>
    </defs>
  );
});
