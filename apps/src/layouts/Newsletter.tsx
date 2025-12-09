/**
 * Description : Newsletter.tsx - 📌 뉴스레터 구독 컴포넌트
 * Author : Shiwoo Min
 * Date : 2025-11-18
 */

import { useState } from "react";
import Button from "@/components/Button";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] =
    useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // 실제 연동 대신 데모용 타임아웃
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 800);
  };

  return (
    <section className="bg-blue-50 py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">

        {/* 아이콘 */}
        <div className="w-14 h-14 flex items-center justify-center mx-auto rounded-full bg-blue-600/10 mb-6">
          <i className="ri-mail-open-line text-3xl text-blue-600"></i>
        </div>

        {/* 제목 */}
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          AI 혁신 소식 받기
        </h2>

        {/* 설명 */}
        <p className="text-gray-600 mb-10 leading-relaxed">
          최신 AI 트렌드, DevOps 베스트 프랙티스, 그리고 Artiordex의
          혁신적인 자동화 솔루션 소식을 받아보세요.
        </p>

        {/* 폼 영역 */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center"
        >
          {/* 이메일 입력 */}
          <input
            type="email"
            placeholder="이메일 주소를 입력하세요"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full sm:w-80 px-4 py-3 rounded-xl
              bg-white text-gray-900 placeholder-gray-500
              border border-gray-300
              focus:ring-2 focus:ring-blue-500 outline-none transition
            "
          />

          {/* 공용 버튼 사용 */}
          <Button
            type="submit"
            variant="primary"
            loading={status === "loading"}
            className="px-6 py-3 rounded-xl"
          >
            <i className="ri-send-plane-2-line text-lg mr-1"></i>
            {status === "loading" ? "구독 중…" : "구독하기"}
          </Button>
        </form>

        {/* 상태 메시지 */}
        {status === "success" && (
          <p className="text-green-600 text-sm mt-4">
            구독이 완료되었습니다! 🎉
          </p>
        )}
        {status === "error" && (
          <p className="text-red-500 text-sm mt-4">
            오류가 발생했습니다. 다시 시도해주세요.
          </p>
        )}
      </div>
    </section>
  );
}
