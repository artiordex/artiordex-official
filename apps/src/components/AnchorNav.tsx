/**
 * Description : AnchorNav.tsx - 📌 섹션 앵커 네비게이션
 * Author : Shiwoo Min
 * Date : 2025-11-18
 */

import { useState, useEffect } from 'react';

interface NavSection {
  id: string;
  label: string;
  icon?: string;
}

interface AnchorNavProps {
  sections: NavSection[];
  position?: 'left' | 'right';
  showLabels?: boolean;
  className?: string;
}

export default function AnchorNav({
  sections,
  position = 'right',
  showLabels = true,
  className = '',
}: AnchorNavProps) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || '');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 첫 섹션을 지나면 네비게이션 표시
    const firstSection = document.getElementById(sections[0]?.id);
    if (!firstSection) return;

    const showNavObserver = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    showNavObserver.observe(firstSection);

    // 활성 섹션 감지
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: [0.3, 0.5, 0.7] }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
      showNavObserver.disconnect();
    };
  }, [sections]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const positionClasses = position === 'right' ? 'right-8' : 'left-8';

  return (
    <nav
      className={`fixed ${positionClasses} top-1/2 -translate-y-1/2 z-40
        hidden lg:block transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        } ${className}`}
      aria-label="섹션 네비게이션"
    >
      <ul className="space-y-4">
        {sections.map(({ id, label, icon }) => {
          const isActive = activeSection === id;

          return (
            <li key={id}>
              <button
                onClick={() => handleClick(id)}
                className={`group flex items-center gap-3 transition-all duration-300
                  ${position === 'right' ? 'flex-row' : 'flex-row-reverse'}
                  ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                aria-label={`${label} 섹션으로 이동`}
                aria-current={isActive ? 'true' : 'false'}
              >
                {/* 인디케이터 점 */}
                <span
                  className={`relative rounded-full transition-all duration-300
                    ${isActive ? 'bg-primary-500 w-3 h-3' : 'bg-gray-400 w-2 h-2'}`}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-full bg-primary-500 animate-ping opacity-75" />
                  )}
                </span>

                {/* 라벨 (옵션) */}
                {showLabels && (
                  <span
                    className={`text-xs font-medium whitespace-nowrap transition-all duration-300
                      ${isActive ? 'text-primary-600' : 'text-gray-600'}
                      ${position === 'right' ? 'translate-x-2' : '-translate-x-2'}
                      opacity-0 group-hover:opacity-100
                      ${position === 'right' ? 'group-hover:translate-x-0' : 'group-hover:translate-x-0'}`}
                  >
                    {icon && <i className={`${icon} mr-1`} aria-hidden="true" />}
                    {label}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* 진행 바 (옵션) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-gray-200 -z-10">
        <div
          className="w-full bg-primary-500 transition-all duration-300"
          style={{
            height: `${
              (sections.findIndex((s) => s.id === activeSection) / (sections.length - 1)) * 100
            }%`,
          }}
        />
      </div>
    </nav>
  );
}
