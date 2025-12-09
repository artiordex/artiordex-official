/**
 * Description : QuickMenu.tsx - 플로팅 퀵메뉴 React 컴포넌트
 * Author : Shiwoo Min
 * Date : 2025-09-19
 */

import type { QuickMenuItem, QuickMenuProps } from "@/types/layout.types";
import { useEffect, useState } from "react";

// JSON 파일 직접 import
import quickMenuData from "@/data/quickMenu.json";

export const QuickMenu: React.FC<QuickMenuProps> = ({
  position = "bottom-right",
  showScrollToTop = true,
  scrollThreshold = 300,
  className = "",
  buttonColor = "bg-blue-600 hover:bg-blue-700",
  enableAnimation = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [items, setItems] = useState<QuickMenuItem[]>([]);

  // JSON 로드
  useEffect(() => {
    setItems(quickMenuData as QuickMenuItem[]);
  }, []);

  // 스크롤 감지
  useEffect(() => {
    const handler = () => {
      setShowScrollButton(window.scrollY > scrollThreshold);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [scrollThreshold]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 클릭 핸들러 처리
  const handleItemClick = (item: QuickMenuItem) => {
    if (item.href) {
      if (item.target === "_blank") window.open(item.href, "_blank");
      else window.location.href = item.href;
      return;
    }

    console.log(item.label + " 클릭");
  };

  const positionClasses = {
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6",
  };

  const menuDirectionClasses = {
    "bottom-right": "bottom-20 right-0",
    "bottom-left": "bottom-20 left-0",
    "top-right": "top-20 right-0",
    "top-left": "top-20 left-0",
  };

  const tooltipPositionClasses = {
    "bottom-right": "right-14",
    "bottom-left": "left-14",
    "top-right": "right-14",
    "top-left": "left-14",
  };

  const renderIcon = (icon: string | React.ReactNode) => {
    if (typeof icon === "string") return <i className={`${icon} text-lg`} />;
    return icon;
  };

  return (
    <div className={`fixed z-50 ${positionClasses[position]} ${className}`}>
      <div className="relative">

        {/* 펼쳐지는 메뉴 */}
        {isOpen && (
          <div
            className={`absolute ${menuDirectionClasses[position]}
              transition-all duration-300 ease-out`}
          >
            <div className="flex flex-col items-center space-y-4 mb-3">

              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="relative group animate-fade-in-up"
                  style={{
                    animationDelay: enableAnimation ? `${index * 60}ms` : "0ms",
                    animationFillMode: "backwards",
                  }}
                >
                  <button
                    onClick={() => handleItemClick(item)}
                    className="
                      w-14 h-14
                      bg-white rounded-full
                      shadow-lg border border-gray-200
                      flex items-center justify-center
                      text-gray-600 hover:text-blue-600 hover:bg-blue-50
                      hover:scale-110 transition-all duration-200
                    "
                    title={item.label}
                  >
                    {renderIcon(item.icon)}
                  </button>

                  {/* 툴팁 */}
                  <div
                    className={`
                      absolute top-1/2 transform -translate-y-1/2 opacity-0
                      group-hover:opacity-100 transition-opacity duration-200
                      pointer-events-none ${tooltipPositionClasses[position]}
                    `}
                  >
                    <div className="bg-gray-800 text-white px-3 py-1.5 rounded text-sm whitespace-nowrap shadow-lg">
                      {item.label}
                    </div>
                  </div>
                </div>
              ))}

              {/* 맨 위로 이동 버튼 */}
              {showScrollToTop && showScrollButton && (
                <button
                  onClick={scrollToTop}
                  className="
                    w-14 h-14 bg-white rounded-full shadow-lg border border-gray-200
                    flex items-center justify-center text-gray-600
                    hover:text-blue-600 hover:bg-blue-50 hover:scale-110
                    transition-all duration-200 animate-fade-in-up
                  "
                  style={{
                    animationDelay: enableAnimation
                      ? `${items.length * 60}ms`
                      : "0ms",
                    animationFillMode: "backwards",
                  }}
                  title="위로 가기"
                >
                  <i className="ri-arrow-up-line text-lg" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* QuickMenu 메인 버튼 */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`
            w-16 h-16
            ${buttonColor}
            text-white rounded-full shadow-lg
            transition-all duration-300 flex items-center justify-center
            hover:scale-110 active:scale-95
          `}
          aria-label={isOpen ? "퀵메뉴 닫기" : "퀵메뉴 열기"}
        >
          <i
            className={`
              ri-add-line text-2xl transition-transform duration-300
              ${isOpen ? "rotate-45" : "rotate-0"}
            `}
          />
        </button>
      </div>
    </div>
  );
};

export default QuickMenu;
