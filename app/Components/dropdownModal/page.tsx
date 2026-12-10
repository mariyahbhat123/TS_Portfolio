"use client";

import { FiDownload } from "react-icons/fi";
import type { NavigationRefs } from "../navbar/page";

interface NavigationModalProps {
  isOpen: boolean;
  activeSection: string;
  onNavigate: (section: keyof NavigationRefs) => void;
}

export default function page({
  isOpen,
  activeSection,
  onNavigate,
}: NavigationModalProps) {
  const navItems: (keyof NavigationRefs)[] = [
    "home",
    "about",
    "experience",
    "projects",
    "skills",
    "education",
    "contact",
  ];

  if (!isOpen) return null;

  return (
    <div className="w-[500px] bg-[#111412] px-6 py-10  ">
      {/* Navigation heading */}
      <p className="text-xs tracking-widest text-[#A0A89E] mb-5">NAVIGATION</p>

      {/* Navigation items */}
      <div className="flex flex-col gap-2">
        {navItems.map((item, index) => (
          <button
            key={item}
            onClick={() => onNavigate(item)}
            className={`flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all hover:cursor-pointer ${
              activeSection === item
                ? "bg-[#171C18] text-[#A3E635] border-l-2 border-[#A3E635]"
                : "text-white hover:bg-[#171C18]"
            }`}
          >
            <div className="flex items-center gap-5">
              <span className="text-xs text-[#7C857C] font-mono">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="text-lg sm:text-xl capitalize">{item}</span>
            </div>

            {activeSection === item && (
              <span className="flex items-center gap-2 text-xs text-[#A3E635]">
                <span className="w-2 h-2 rounded-full bg-[#A3E635]" />
                Active
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Footer actions */}
      <div className="mt-10">
        <a
          href="/resume/Mariyah_Bhat_Frontend_Developer_Resume.pdf"
          download="Mariyah_Bhat_Resume.pdf"
          className="flex items-center justify-center gap-2 w-full bg-[#A3E635] hover:bg-[#8BC34A] text-black font-medium py-3 rounded-lg  transition-colors"
        >
          <FiDownload size={16} />
          Download Resume
        </a>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <a
            href="https://github.com/mariyahbhat123"
            target="_blank"
            rel="noreferrer"
            className="text-center bg-[#1F2320] hover:bg-[#2A2E2B]  border border-[#2A2E2B] text-[#F2F4F0] rounded-lg py-3 text-sm hover:cursor-pointer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/mariyah-bhat-699670322/"
            target="_blank"
            rel="noreferrer"
            className="text-center bg-[#1F2320] hover:bg-[#2A2E2B]  border border-[#2A2E2B] text-[#F2F4F0] rounded-lg py-3 text-sm hover:cursor-pointer"
          >
            LinkedIn
          </a>

          <a
            href="mailto:mariyahbhat123@gmail.com"
            className="text-center bg-[#1F2320] hover:bg-[#2A2E2B]  border border-[#2A2E2B] text-[#F2F4F0] hover:cursor-pointer rounded-lg py-3 text-sm "
          >
            Email
          </a>
        </div>
      </div>
    </div>
  );
}
