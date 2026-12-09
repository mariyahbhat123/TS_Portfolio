import React from "react";
import { TiTick } from "react-icons/ti";

interface HighlightProps {
  id: number;
  value: string;
}

const HighLight: HighlightProps[] = [
  {
    id: 1,
    value: "1.3 years of professional experience",
  },
  {
    id: 2,
    value: "React.js development",
  },
  {
    id: 3,
    value: "REST API integration",
  },
  {
    id: 4,
    value: "Reusable component architecture",
  },
  {
    id: 5,
    value: "Dashboard and UI development",
  },
];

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
      className={`flex  ${isMobile || isTablet ? "flex-col  gap-y-8" : "gap-8 flex-row items-center px-16"} `}
    >
      <div className={`flex flex-col gap-y-6 ${isDesktop ? "w-1/2" : ""}`}>
        <div>
          <h1
            className={`uppercase text-[#A3E635] font-semibold ${isMobile ? "text-sm" : "text-base"}`}
          >
            About
          </h1>
        </div>
        <div className={` space-y-4`}>
          <div>
            <h1
              className={` font-semibold ${isMobile ? "text-3xl" : isTablet ? "text-4xl" : "text-5xl"}  `}
            >
              A little about me.
            </h1>
          </div>
          <div className={`flex flex-col gap-y-4`}>
            <p className={`text-xl text-[#A0A89E]`}>
              I'm a Frontend Developer with professional experience as a UI
              Developer at AeroAegis Pvt. Ltd. I have worked on multiple company
              projects involving dashboards, role-based interfaces, user
              management, chat features, billing pages and API integrations.
            </p>
            <p className={`text-base text-[#A0A89E]`}>
              My primary experience is in React.js and Javascript, with a focus
              on reusable components, responsive layouts, API integration and
              maintainable frontend development.
            </p>
            <p className={`text-base `}>
              I'm currently expanding my skills in TypeScript and Next.js.
            </p>
          </div>
        </div>
      </div>
      <div className={` ${isDesktop ? "w-1/2" : ""}`}>
        <div className="rounded-lg border border-[#2A2E2B]  px-4 py-2 bg-[#181B19] ">
          <div
            className={`flex flex-row items-center justify-between py-4 border-b border-b-[2A2E2B] ${isMobile ? "text-sm" : "text-base"}`}
          >
            <div>
              <p className="text-[#A0A89E]">Key Highlights</p>
            </div>
            <div>
              <p className="text-[#A3E635]">1.3 YRS</p>
            </div>
          </div>
          <div className=" py-4">
            {HighLight.map((highlight: HighlightProps) => (
              <div key={highlight.id} className="flex gap-5 py-2">
                <span className="w-10 shrink-0   ">
                  <TiTick size={20} className="text-[#A3E635]" />
                </span>
                <p className="text-[#A0A89E]">{highlight.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
