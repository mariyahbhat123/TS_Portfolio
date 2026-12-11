"use client";

import React from "react";
import { BiArrowBack } from "react-icons/bi";
import { MdOutlineLinkOff } from "react-icons/md";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="flex flex-col space-y-6 xl:space-y-10 justify-center items-center h-screen px-6 md:px-20 xl:px-40">
      <div className="text-center space-y-4">
        <div className="space-y-4 ">
          <div className="flex justify-center">
            <div className="bg-[#1E261B] rounded-full w-44 py-1 ">
              <p className="uppercase text-[#A3E635] text-sm ">
                <span className="inline-flex items-center bg-[#A3E635] rounded-full px-1 py-1 mr-2"></span>
                Route Not Found
              </p>
            </div>
          </div>
          <h1 className="text-[#A3E635] text-4xl xl:text-6xl font-semibold">
            404
          </h1>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl xl:text-4xl font-semibold">
            Oops! Page not found.
          </h1>
          <p className="text-[#A0A89E] text-xl xl:text-2xl">
            The page you're looking for doesn't exist or is currently
            unavailable.
          </p>
        </div>
        <div className="flex justify-center items-center">
          <button
            onClick={() => router.push("/")}
            className="bg-[#A3E635] hover:bg-[#8BC34A] text-[#121F00] w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-x-2 hover:cursor-pointer md:w-60 xl:w-80 xl:text-lg"
          >
            <BiArrowBack /> Back to Home
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-[#2A2E2B] w-full xl:w-[60%] ">
        <div
          className={`flex flex-row items-center justify-between bg-[#181B19] border-b border-b-[#2A2E2B] px-4 py-2 text-sm md:text-base`}
        >
          <div className={`flex flex-row items-center gap-2 `}>
            <p className="rounded-full bg-[#2A2E2B] w-2 h-2"></p>
            <p className="rounded-full bg-[#2A2E2B] w-2 h-2"></p>
            <p className="rounded-full bg-[#2A2E2B] w-2 h-2"></p>
          </div>
          <div>
            <p className="text-[#A0A89E]">route-resolver.ts</p>
          </div>
          <div>
            <p className="text-[#A3E635]">404</p>
          </div>
        </div>
        <div>
          <DeveloperErrorCard />
        </div>
      </div>
    </div>
  );
}

const DeveloperErrorCard = () => {
  return (
    <div className=" bg-[#121614] px-6 py-8 ">
      {/* Code editor */}
      <div className="space-y-4  md:text-[16px] sm:text-[8px] leading-relaxed">
        <div className="rounded-lg border border-[#2A2E2B] w-full flex justify-center items-center space-x-2 px-4 py-2 ">
          <p className="rounded-full bg-[#A3E635] w-2.5 h-2"></p>
          <p>/home</p>
          <hr className="border-dashed text-[#8B9389] w-14 md:w-36 xl:w-48" />
          <div className="rounded-full bg-[#1F2320] border border-[#2A2E2B] px-1.5 py-1.5">
            <MdOutlineLinkOff className="text-[#A3E635]" />
          </div>
          <hr className="border-dashed  text-[#8B9389]  w-14 md:w-36 xl:w-48" />
          <p className="text-[#A0A89E]">/unknown</p>
          <p className="rounded-full border border-[#A0A89E] w-2.5 h-2"></p>
        </div>
        {/* Line 01 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]  ">01</span>
          <p>
            <span className="text-[#A3E635]">const</span>{" "}
            <span className="text-[#eeeeee]">error</span>{" "}
            <span className="text-[#b0b8b1]">=</span>{" "}
            <span className="text-[#eeeeee]">{"{"}</span>
          </p>
        </div>

        {/* Line 02 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]">02</span>
          <p className="pl-5">
            <span className="text-[#a0aaa2]">status:</span>{" "}
            <span className="text-[#eeeeee]">404</span>,
          </p>
        </div>

        {/* Line 03 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]">03</span>
          <p className="pl-5">
            <span className="text-[#a0aaa2]">code:</span>{" "}
            <span className="text-[#A3E635]">"ROUTE_NOT_FOUND"</span>,
          </p>
        </div>

        {/* Line 04 */}
        <div className="flex gap-5">
          <span className="w-10 shrink-0 text-[#858d86]">04</span>
          <p className="pl-5">
            <span className="text-[#a0aaa2]">message:</span>{" "}
            <span className="text-[#eeeeee]">
              "Requested page is unavailable"
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
