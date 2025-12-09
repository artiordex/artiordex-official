/**
 * Description : about.config.ts - 📌 About 섹션 설정
 * Author : Shiwoo Min
 * Date : 2025-11-17
 */

export const aboutConfig = {
  section: {
    spacing: 'xl' as const,
    background: 'muted' as const,
    titleAlign: 'center' as const,
  },
  animation: {
    threshold: 0.3,
    cardDelays: {
      vision: '0ms',
      values: '200ms',
      stats: '400ms',
    },
    teamDelayStart: 600,
    teamDelayIncrement: 200,
  },
  counter: {
    duration: 2000, // 2초
    fps: 50, // 50 프레임
  },
} as const;
