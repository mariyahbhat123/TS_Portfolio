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
    <div className={` space-y-8  h-full  `}>
      <div>
        <div className={` space-y-2`}>
          <h1
            className={`uppercase text-[#A3E635] font-semibold ${isMobile ? "text-sm" : "text-base"}`}
          >
            Certifications
          </h1>
          <h1
            className={` font-semibold ${isMobile ? "text-3xl" : isTablet ? "text-4xl" : "text-5xl"}  `}
          >
            Verified Credentials
          </h1>
        </div>
      </div>
      <div>
        <div className="rounded-lg border border-[#2A2E2B]  px-4 py-2 bg-[#181B19] lg:h-52 ">
          <div className={`border-b border-b-[#2A2E2B] py-4 space-y-2`}>
            <div className="flex justify-between items-center">
              <h1 className="text-sm lg:text-lg">
                Frontend Developer (React) Certificate
              </h1>
              <p className="text-[#A3E635] text-xs">June 2026</p>
            </div>
            <div>
              <p className=" text-sm text-[#A0A89E] lg:text-base">HackerRank</p>
            </div>
          </div>
          <div className="py-4 space-y-2">
            <div className="flex justify-between items-center">
              <h1 className="text-sm  lg:text-lg">Claude Code 101</h1>
              <p className="text-[#A3E635] text-xs"> 2026</p>
            </div>
            <div>
              <p className=" text-sm text-[#A0A89E] lg:text-base">
                Anthropic Academy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
