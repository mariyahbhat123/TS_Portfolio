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
        <a href="#" className="text-[#A0A89E]">
          GitHub
        </a>
        <a href="#" className="text-[#A0A89E]">
          LinkedIn
        </a>
        <a href="#" className="text-[#A3E635]">
          Resume
        </a>
      </div>
    </div>
  );
}
