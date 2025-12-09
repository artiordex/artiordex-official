/**
 * Description : Section.tsx - 📌 섹션 레이아웃 컴포넌트
 * Author : Shiwoo Min
 * Date : 2025-11-18
 */
import { forwardRef } from 'react';
import type { SectionProps } from '@/types/layout.types';
import { cva } from 'class-variance-authority';

// 섹션 variant 스타일 정의
const sectionVariants = cva('w-full', {
  variants: {
    spacing: {
      none: '',
      sm: 'py-8',
      md: 'py-12',
      lg: 'py-16',
      xl: 'py-20',
      '2xl': 'py-24',
    },
    background: {
      transparent: 'bg-transparent',
      white: 'bg-white',
      muted: 'bg-bg-muted',
      soft: 'bg-bg-soft',
      dark: 'bg-dark-900',
      gradient: 'bg-gradient-to-br from-white to-gray-50',
    },
  },
  defaultVariants: {
    spacing: 'md',
    background: 'transparent',
  },
});

// 섹션 컴포넌트 정의
const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      className = '',
      spacing,
      background,
      title,
      subtitle,
      description,
      titleAlign = 'left',
      actions,
      children,
      maxWidth = '7xl',
      ...restProps // ✅ title 등을 제외한 나머지 props
    },
    ref
  ) => {
    const maxWidthClasses = {
      '4xl': 'max-w-4xl',
      '5xl': 'max-w-5xl',
      '6xl': 'max-w-6xl',
      '7xl': 'max-w-7xl',
      full: 'max-w-full',
    };

    return (
      <section
        ref={ref}
        className={`${sectionVariants({ spacing, background })} ${className}`}
        {...restProps} // ✅ title이 제외된 props만 전달
      >
        <div className={`${maxWidthClasses[maxWidth]} mx-auto px-4 sm:px-6 lg:px-8`}>
          {(title || subtitle || description || actions) && (
            <div
              className={`mb-12 ${
                titleAlign === 'center'
                  ? 'text-center'
                  : titleAlign === 'right'
                  ? 'text-right'
                  : 'flex items-start justify-between'
              }`}
            >
              <div
                className={`space-y-4 ${
                  titleAlign === 'center' ? 'mx-auto max-w-3xl' : ''
                }`}
              >
                {subtitle && (
                  <p className="text-sm font-medium text-primary-500 uppercase tracking-wider">
                    {subtitle}
                  </p>
                )}
                {title && (
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900">
                    {title}
                  </h2>
                )}
                {description && (
                  <p className="text-lg md:text-xl text-dark-600 leading-relaxed">
                    {description}
                  </p>
                )}
              </div>
              {actions && titleAlign === 'left' && (
                <div className="flex items-center space-x-3">{actions}</div>
              )}
            </div>
          )}
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = 'Section';

export default Section;
