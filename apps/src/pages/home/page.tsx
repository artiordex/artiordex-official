/**
 * Description : home/page - 📌 메인 홈 페이지 콘텐츠
 * Author : Shiwoo Min
 * Date : 2025-11-17
 */

import CoverCarouselSection from "@/layouts/CoverCarousel";
import AboutSection from "@/pages/home/components/AboutSection";
import PortfolioSection from "@/pages/home/components/PortfolioSection";
import RoadmapSection from "@/pages/home/components/RoadmapSection";
import ServicesSection from "@/pages/home/components/ServicesSection";
import CTASection from "@/pages/portfolio/components/CTASection";

export default function HomePage() {
  return (
    <>
      {/* 메인 커버 캐러셀 */}
      <CoverCarouselSection />
      {/* 회사 소개 섹션 */}
      <AboutSection />
      {/* CTA 섹션 */}
      <CTASection />
      {/* 포트폴리오 섹션 */}
      <PortfolioSection />
      {/* 서비스 섹션 */}
      <ServicesSection  />
      <RoadmapSection />
    </>
  );
}
