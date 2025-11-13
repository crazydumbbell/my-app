"use client";

import { useState } from "react";
import LinkButton from "@/components/LinkButton";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 실제 링크로 교체하세요
  const links = [
    { title: "KaKao", href: "https://open.kakao.com/" },
    { title: "YouTube", href: "https://youtube.com/" },
    { title: "Threads", href: "https://threads.net/" },
    { title: "LinkedIn", href: "https://linkedin.com/" },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative">
      {/* 메인 컨텐츠 */}
      <div className="w-full max-w-md mx-auto space-y-2">
        {/* 프로필 영역 (선택사항) */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">JeaHyun</h1>
          <p className="text-lg opacity-70">나의 모든 링크를 한곳에서</p>
        </div>

        {/* 링크 버튼들 */}
        <div className="space-y-4">
          {links.map((link, index) => (
            <LinkButton key={index} title={link.title} href={link.href} />
          ))}
        </div>

        {/* Contact 버튼 */}
        <div className="pt-12 text-center">
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-lg md:text-xl font-bold border-b-2 border-transparent hover:border-[#FF0000] hover:text-[#FF0000] transition-all duration-300 pb-1"
          >
            문의하기
          </button>
        </div>
      </div>

      {/* Contact 모달 */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* 푸터 (선택사항) */}
      <footer className="absolute bottom-6 text-sm opacity-50">© 2025</footer>
    </main>
  );
}
