import React from "react";

export default function page({
  isMobile,
  isTablet,
  isDesktop,
}: {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}) {
  return (
    <div
      className={` border-t border-t-[#2A2E2B] ${isDesktop ? "px-16 py-4 flex justify-between items-center" : "px-4 py-2 flex flex-col space-y-4"}`}
    >
      <div>
        <p className="text-[#A0A89E]">Mariyah Bhat - Frontend Developer</p>
      </div>
      <div className="space-x-8">
        <a
          href="https://github.com/mariyahbhat123"
          target="_blank"
          className="text-[#A0A89E] hover:cursor-pointer"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/mariyah-bhat-699670322/"
          target="_blank"
          className="text-[#A0A89E] hover:cursor-pointer"
        >
          LinkedIn
        </a>
        <a
          href="/resume/Mariyah_Bhat_Frontend_Developer_Resume.pdf"
          download="Mariyah_Bhat_Resume.pdf"
          className="text-[#A3E635] hover:cursor-pointer"
        >
          Resume
        </a>
      </div>
    </div>
  );
}
