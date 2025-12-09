/**
 * Description : Chatbot.tsx - 📌 심플 플로팅 챗봇 컴포넌트
 * Author : Shiwoo Min
 * Date : 2025-11-17
 */

import { useState, useEffect, useRef } from "react";

type Message = {
  role: "user" | "bot";
  content: string;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "안녕하세요! 무엇을 도와드릴까요?" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 메시지 스크롤 맨 아래 유지
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };

    // 메시지 추가
    setMessages(prev => [...prev, userMessage]);

    // 간단한 봇 응답
    const botMessage: Message = { role: "bot", content: `응답: ${input}` };

    setTimeout(() => {
      setMessages(prev => [...prev, botMessage]);
    }, 300);

    setInput("");
  };

  return (
    <>
      {/* Floating 버튼 - 왼쪽으로 변경 */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-blue-600 hover:bg-blue-700
          text-white rounded-full shadow-xl flex items-center justify-center
          transition-transform hover:scale-110"
          title="챗봇 열기"
          aria-label="챗봇 열기"
        >
          <i className="ri-robot-line text-2xl" aria-hidden="true" />
        </button>
      )}

      {/* 챗봇 창 - 왼쪽으로 변경 */}
      {isOpen && (
        <div className="
          w-80 h-[500px]
          bg-white rounded-2xl shadow-2xl border border-gray-200
          flex flex-col overflow-hidden
        ">
          {/* Header */}
          <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <h3 className="font-semibold text-lg">AI Assistant</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded-full"
              title="챗봇 닫기"
              aria-label="챗봇 닫기"
            >
              <i className="ri-close-line text-xl" />
            </button>
          </div>

          {/* 메시지 리스트 */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-3 py-2 rounded-lg max-w-[80%] text-sm shadow-sm ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* 입력창 */}
          <div className="border-t p-3 flex gap-2 bg-white">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="메시지를 입력하세요..."
              className="flex-1 border border-gray-300 rounded-full px-3 py-2
              focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button
              onClick={handleSend}
              className="w-10 h-10 bg-blue-600 hover:bg-blue-700
              text-white rounded-full flex items-center justify-center"
              aria-label="메시지 전송"
              title="메시지 전송"
            >
              <i className="ri-send-plane-2-line text-xl" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
