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
    <div className={`  space-y-8  h-full  `}>
      <div>
        <div className={` space-y-2`}>
          <h1
            className={`uppercase text-[#A3E635] font-semibold ${isMobile ? "text-sm" : "text-base"}`}
          >
            Education
          </h1>
          <h1
            className={` font-semibold ${isMobile ? "text-3xl" : isTablet ? "text-4xl" : "text-5xl"}  `}
          >
            Academic Background
          </h1>
        </div>
      </div>
      <div>
        <div className="rounded-lg border border-[#2A2E2B]  px-4 py-2 bg-[#181B19] lg:h-52 ">
          <div className={`border-b border-b-[#2A2E2B] py-4 space-y-2`}>
            <div>
              <h1 className="text-xl">
                Bachelor of Computer Applications (BCA)
              </h1>
            </div>
            <div>
              <p className="text-[#A3E635] text-lg">
                Islamia College of Science & Commerce
              </p>
            </div>
          </div>
          <div
            className={`py-4 space-y-4 ${!isMobile && "flex justify-between items-center"}`}
          >
            <div>
              <p className="text-[#A0A89E] text-base">
                August 2021 - August 2024
              </p>
            </div>
            <div className="bg-[#2A2E2B] rounded-full w-40 text-center py-1 border border-[#2A2E2B]">
              <p>CGPA: 8.68 / 10</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
