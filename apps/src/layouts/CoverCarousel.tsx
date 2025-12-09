/**
 * Description : CoverCarousel.tsx - 📌 메인 커버 캐러셀 섹션 (풀스크린)
 * Author : Shiwoo Min
 * Date : 2025-11-17
 */

import { useEffect, useState } from "react";
import slidesData from "@/data/CoverCarousel.json";

interface CoverItem {
  video: string;
  title: string;
  highlight: string;
  description: string;
}

export default function CoverCarouselSection() {
  const [slides, setSlides] = useState<CoverItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // JSON 데이터 로드 (fetch 없이 import 사용)
  useEffect(() => {
    setSlides(slidesData);
  }, []);

  // 캐러셀 자동 전환
  useEffect(() => {
    if (slides.length === 0) return;

    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
        setFade(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides]);

  // 스크롤 다운 핸들러
  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight, // 전체 화면 높이만큼 스크롤
      behavior: "smooth",
    });
  };

  if (slides.length === 0) return null;
  const current = slides[currentIndex];

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-dark-900">
      {/* 배경 비디오 */}
      <video
        key={current.video}
        autoPlay
        loop
        muted
        playsInline
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
          fade ? "opacity-40" : "opacity-0"
        }`}
      >
        <source src={current.video} type="video/mp4" />
      </video>

      {/* 어두운 오버레이 */}
      <div className="absolute inset-0 w-full h-full bg-black/60"></div>

      {/* 플로팅 그라데이션 효과 */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-green/20
          rounded-full blur-3xl animate-float-delay"
        ></div>
      </div>

      {/* 버블 애니메이션 */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="bubble absolute w-1 h-1 bg-white/30 rounded-full"
            // eslint-disable-next-line react/forbid-dom-props
            style={{
              "--x": `${Math.random() * 100}%`,
              "--y": `${Math.random() * 100}%`,
              "--delay": `${Math.random() * 2.5}s`,
              "--duration": `${2 + Math.random() * 3}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* 메인 콘텐츠 */}
      <div
        className={`relative z-10 text-center px-4 w-full max-w-6xl mx-auto transition-all duration-700 ${
          fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-tight">
          {current.title}
          <br />
          <span className="text-blue-400 drop-shadow-[0_0_8px_rgba(0,0,0,0.8)] font-bold">
            {current.highlight}
          </span>
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          {current.description}
        </p>
      </div>

      {/* 스크롤 인디케이터 */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20
          flex flex-col items-center gap-2 text-white/80 hover:text-white
          transition-all duration-300 group cursor-pointer"
        aria-label="아래로 스크롤"
      >
        <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          Scroll Down
        </span>
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2
          group-hover:border-white transition-colors">
          <div className="w-1.5 h-2 bg-white/80 rounded-full animate-scroll-down"></div>
        </div>
        <i className="ri-arrow-down-s-line text-2xl animate-bounce" />
      </button>
    </section>
  );
}
