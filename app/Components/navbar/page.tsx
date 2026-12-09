"use client";
import React, { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { FiDownload } from "react-icons/fi";
import type { RefObject } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { setActiveSection } from "@/features/navigation/navgationSlice";
import NavigationModal from "../dropdownModal/page";
import { BiCross } from "react-icons/bi";
import { MdOutlineClose } from "react-icons/md";

export type NavigationRefs = {
  home: RefObject<HTMLDivElement | null>;
  about: RefObject<HTMLDivElement | null>;
  experience: RefObject<HTMLDivElement | null>;
  skills: RefObject<HTMLDivElement | null>;
  projects: RefObject<HTMLDivElement | null>;
  education: RefObject<HTMLDivElement | null>;
  contact: RefObject<HTMLDivElement | null>;
};

interface NavbarProps {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  navigationRefs: NavigationRefs;
  onMenuOpen: () => void;
  isMenuOpen: boolean;
}

export default function page({
  isMobile,
  isTablet,
  isDesktop,
  navigationRefs,

  onMenuOpen,
  isMenuOpen,
}: NavbarProps) {
  const [isActive, setIsActive] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const activeSection = useAppSelector(
    (state) => state.navigation.activeSection,
  );

  const handleNavigation = (section: keyof NavigationRefs) => {
    navigationRefs[section]?.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    dispatch(setActiveSection(section));
  };

  const navItems: (keyof NavigationRefs)[] = [
    "home",
    "about",
    "experience",
    "projects",
    "skills",
    "education",
    "contact",
  ];
  return (
    <div
      className={`flex flex-row justify-between items-center border-b border-b-[#2A2E2B] bg-[#0a0a0a] sticky top-0 z-50 ${isDesktop ? "px-16 py-4" : "px-4 py-2"}`}
    >
      <div className="flex flex-row items-center gap-2">
        <div
          className={` rounded-lg bg-[#1F2320] border border-[#2A2E2B]   flex items-center justify-center  ${isMobile ? "px-1.5 py-1.5 text-sm" : "p-2"}`}
        >
          <p className="text-white font-semibold ">MB</p>
        </div>
        <p
          className={` font-semibold text-[#A0A89E] ${isMobile ? "text-sm" : "text-base"}`}
        >
          dev.portfolio
        </p>
      </div>

      {isDesktop && (
        <div className="flex flex-row gap-6 items-center text-base font-semibold">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNavigation(item)}
              className={`capitalize  hover:cursor-pointer ${
                activeSection === item ? "text-white" : "text-[#A0A89E]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      {isDesktop && (
        <div>
          <a
            href="/resume/Mariyah_Bhat_Frontend_Developer_Resume.pdf"
            download="Mariyah_Bhat_Resume.pdf"
            className="flex items-center justify-center gap-x-2 bg-[#1F2320] text-sm text-semibold py-2 px-4 rounded-lg border border-[#2A2E2B] hover:bg-[#2A2E2B] hover:cursor-pointer"
          >
            <FiDownload size={16} /> Resume
          </a>
        </div>
      )}

      {isMobile || isTablet ? (
        <div className="flex flex-row gap-4 items-center">
          <div>
            <a
              href="/resume/Mariyah_Bhat_Frontend_Developer_Resume.pdf"
              download="Mariyah_Bhat_Resume.pdf"
              className={`flex items-center justify-center gap-x-1 bg-[#1F2320] text-sm text-semibold rounded-lg border border-[#2A2E2B] hover:bg-[#2A2E2B] hover:cursor-pointer ${isMobile ? "py-1.5 px-2" : "py-2 px-4"}`}
            >
              <FiDownload size={isMobile ? 14 : 16} /> Resume
            </a>
          </div>
          <div
            className={` rounded-lg bg-[#1F2320] border border-[#2A2E2B]   flex items-center justify-center hover:bg-[#2A2E2B] hover:cursor-pointer ${isMobile ? "px-2 py-1.5" : "p-2"}`}
            onClick={onMenuOpen}
          >
            {isMenuOpen ? (
              <MdOutlineClose size={20} />
            ) : (
              <GiHamburgerMenu size={20} />
            )}
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
