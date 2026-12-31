/*
=============================================================================
파일명: index.ts
경로: apps/src/i18n/index.ts
목적: 공식 사이트의 표시 언어와 언어별 문구를 연결함
작성자: AI전략팀
작성일: 2025-11-17
수정일: 2026-12-25
=============================================================================
*/
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { ja } from './ja';
import { ko } from './ko';
import { zh } from './zh';

export type { Messages } from './ko';

export const languages = [
  { code: 'ko', tag: 'ko', label: '한국어', messages: ko },
  { code: 'en', tag: 'en', label: 'English', messages: en },
  { code: 'ja', tag: 'ja', label: '日本語', messages: ja },
  { code: 'de', tag: 'de', label: 'Deutsch', messages: de },
  { code: 'es', tag: 'es', label: 'Español', messages: es },
  { code: 'zh', tag: 'zh-Hans', label: '简体中文', messages: zh },
] as const;

export type Language = (typeof languages)[number];
