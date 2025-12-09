/**
 * Description : Main.tsx - 📌 메인 홈 페이지
 * Author : Shiwoo Min
 * Date : 2025-11-17
 */

import AppShell from "@/layouts/AppShell";
import Chatbot from "@/layouts/Chatbot";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import Newsletter from "@/layouts/Newsletter";
import { QuickMenu } from "@/layouts/QuickMenu";
import { Outlet } from "react-router-dom";

export default function MainPage() {
  return (
    <AppShell
      variant="default"
      showHeader
      showFooter
      headerSlot={<Header />}
      footerSlot={<Footer />}
    >
      {/* 페이지별 콘텐츠 */}
      <main>
        <Outlet />
      </main>

      {/* 왼쪽 → 챗봇 */}
      <div className="fixed bottom-6 left-6 z-50">
        <Chatbot />
      </div>

      {/* 오른쪽 → 퀵메뉴 */}
      <div className="fixed bottom-6 right-6 z-50">
        <QuickMenu position="bottom-right" />
      </div>

      <Newsletter />
    </AppShell>
  );
}
