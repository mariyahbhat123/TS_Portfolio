"use client";

import React from "react";
import { FaArrowDown } from "react-icons/fa6";

import { FiDownload } from "react-icons/fi";

import type { NavigationRefs } from "../../Components/navbar/page";

export default function page({
  isMobile,
  isTablet,
  isDesktop,
  onNavigate,
}: {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  onNavigate: (section: keyof NavigationRefs) => void;
}) {
  return (
    <div
      className={`flex  ${isMobile || isTablet ? "flex-col  gap-y-8" : "gap-8 flex-row items-center px-16"} `}
    >
      <div className={`flex flex-col gap-y-6 ${isDesktop ? "w-1/2" : ""}`}>
        <div
          className={`flex items-center  gap-3 ${isMobile ? "text-sm" : "text-base"}`}
        >
          <div>
            {" "}
            <p className="uppercase text-[#A3E635]">Frontend Developer</p>
          </div>
          <div className="flex items-center justify-center rounded-full bg-[#1E261B]  px-4 py-1 gap-x-2">
            <p className=" bg-[#A3E635] w-2 h-2 rounded-full"></p>
            <p className="text-[#CAEF91]">Open to Opportunities</p>
          </div>
        </div>
        <div
          className={`flex flex-col gap-4 ${isMobile ? "text-sm" : "text-base"}`}
        >
          <h1
            className={`font-bold text-[#F5F5F4] ${isMobile ? "text-3xl" : isTablet ? "text-4xl" : "text-5xl"}`}
          >
            Building thoughtful digital experiences through clean and functional
            interfaces
          </h1>
          <p className={` text-xl text-[#A0A89E]`}>
            I'm a Frontend developer with 1.3 years of professional experience
            building React.js interfaces, Interactive dashboards, reusable
            components and API-integrated applications.
          </p>
          <p className={`text-base text-[#A0A89E]`}>
            I enjoy turning complex requirements into responsive, functional and
            user-friendly interfaces.
          </p>
        </div>

        <div className={`flex  gap-4 ${isMobile ? "flex-col" : ""}`}>
          <div className={`${isMobile ? "w-full" : "w-1/3"}`}>
            <button
              className="bg-[#A3E635] hover:bg-[#8BC34A] text-[#121F00] w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-x-2 hover:cursor-pointer"
              onClick={() => onNavigate("experience")}
            >
              View My Work <FaArrowDown size={16} />
            </button>
          </div>
          <div className={` grid grid-cols-4 gap-2`}>
            <div className="col-span-3">
              <a
                href="/resume/Mariyah_Bhat_FrontendDev.pdf"
                download="Mariyah_Bhat_Resume.pdf"
                className="bg-[#1F2320] hover:bg-[#2A2E2B]  border border-[#2A2E2B] text-[#F2F4F0] w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-x-2 hover:cursor-pointer"
              >
                <FiDownload size={16} /> Download Resume
              </a>
            </div>
            <div className="flex flex-row gap-2 items-center justify-center">
              <a
                href="https://github.com/mariyahbhat123"
                target="_blank"
                className="bg-[#1F2320] hover:bg-[#2A2E2B]  text-[#F2F4F0]   p-2.5 rounded-lg font-semibold hover:cursor-pointer border border-[#2A2E2B]"
              >
                <img
                  src="/icons/github.svg"
                  alt="GitHub Logo"
                  style={{
                    width: "20px",
                    height: "20px",
                    minWidth: "20px",
                    objectFit: "contain",
                  }}
                />
              </a>

              <a
                href="https://www.linkedin.com/in/mariyah-bhat-699670322/"
                target="_blank"
                className="bg-[#1F2320] hover:bg-[#2A2E2B]  text-[#F2F4F0]  p-2.5 rounded-lg font-semibold hover:cursor-pointer border border-[#2A2E2B]"
              >
                <img
                  src="/icons/linkedin.svg"
                  alt="LinkedIn Logo"
                  style={{
                    width: "20px",
                    height: "20px",
                    minWidth: "20px",
                    objectFit: "contain",
                  }}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className={` ${isDesktop ? "w-1/2" : ""}`}>
        <div className="rounded-lg border border-[#2A2E2B] w-full ">
          <div
            className={`flex flex-row items-center justify-between bg-[#181B19] border-b border-b-[#2A2E2B] px-4 py-2 ${isMobile ? "text-sm" : "text-base"}`}
          >
            <div className={`flex flex-row items-center gap-2 `}>
              <p className="rounded-full bg-[#2A2E2B] w-2 h-2"></p>
              <p className="rounded-full bg-[#2A2E2B] w-2 h-2"></p>
              <p className="rounded-full bg-[#2A2E2B] w-2 h-2"></p>
            </div>
            <div>
              <p className="text-[#A0A89E]">developer.profile.ts</p>
            </div>
            <div>
              <p className="text-[#A3E635]">TSX</p>
            </div>
          </div>
          <div className="">
            <DeveloperCard />
          </div>
        </div>
      </div>
    </div>
  );
}

const DeveloperCard = () => {
  const technologies = [
    "React.js",
    "JavaScript",
    "Tailwind CSS",
    "REST APIs",
    "Git",
  ];

  return (
    <div className=" bg-[#121614] px-6 py-8 ">
      {/* Code editor */}
      <div className="space-y-4  md:text-[16px] sm:text-[8px] leading-relaxed">
        {/* Line 01 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]  ">01</span>
          <p>
            <span className="text-[#A3E635]">const</span>{" "}
            <span className="text-[#eeeeee]">developer</span>{" "}
            <span className="text-[#b0b8b1]">=</span>{" "}
            <span className="text-[#eeeeee]">{"{"}</span>
          </p>
        </div>

        {/* Line 02 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]">02</span>
          <p className="pl-5">
            <span className="text-[#a0aaa2]">role:</span>{" "}
            <span className="text-[#eeeeee]">"Frontend Developer"</span>,
          </p>
        </div>

        {/* Line 03 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]">03</span>
          <p className="pl-5">
            <span className="text-[#a0aaa2]">experience:</span>{" "}
            <span className="text-[#A3E635]">"1.3+ years"</span>,
          </p>
        </div>

        {/* Line 04 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]">04</span>
          <p className="pl-5">
            <span className="text-[#a0aaa2]">specialty:</span>{" "}
            <span className="text-[#eeeeee]">"React.js & Modern UI"</span>,
          </p>
        </div>

        {/* Line 05 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]">05</span>
          <p className="min-w-0 pl-5">
            <span className="text-[#a0aaa2]">focus:</span>{" "}
            <span className="text-[#eeeeee]">
              ["Components", "Dashboards",
              <br className="hidden sm:block" />
              <span className="sm:ml-0">"APIs"]</span>
            </span>
          </p>
        </div>

        {/* Line 06 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]">06</span>
          <p>
            <span className="text-[#eeeeee]">{"};"}</span>
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-[#303632]" />

      {/* Technology badges */}
      <div className="flex flex-wrap gap-3  md:text-sm sm:text-[8px]">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-[#2c322e] bg-[#202522] px-4 py-1 text-[#a0aaa2] transition-all duration-300 hover:border-lime-400/50 hover:text-lime-400"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
