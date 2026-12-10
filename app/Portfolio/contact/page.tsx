import React from "react";
import { FiDownload } from "react-icons/fi";
import { MdEmail } from "react-icons/md";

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
    <div className="lg:px-16">
      {" "}
      <div className="rounded-lg border border-[#2A2E2B]  px-4 py-2 bg-[#181B19] lg:h-52 space-y-4">
        <div className="space-y-2">
          <h1
            className={`uppercase text-[#A3E635] font-semibold ${isMobile ? "text-sm" : "text-base"}`}
          >
            contact
          </h1>

          <h1
            className={` font-semibold ${isMobile ? "text-3xl" : isTablet ? "text-4xl" : "text-5xl"}  `}
          >
            Let's build something together.
          </h1>
          <div>
            <p className=" text-base text-[#A0A89E] lg:text-lg">
              I'm currently open to frontend development opportunities and
              interested in working with teams building meaningful digital
              products.
            </p>
          </div>
        </div>
        <div
          className={`space-y-2.5 ${isDesktop && "flex flex-row space-x-8"}`}
        >
          <div className={`${isDesktop && "w-56"}`}>
            <a
              href="mailto:mariyahbhat123@gmail.com"
              className="w-full text-[#121F00] font-semibold rounded-lg bg-[#A3E635] hover:bg-[#a2e635e9] hover:cursor-pointer py-2  flex justify-center items-center "
            >
              <MdEmail className="mr-2.5" /> Email
            </a>
          </div>
          {!isDesktop && (
            <div className={`flex space-x-2 `}>
              <a
                href="https://www.linkedin.com/in/mariyah-bhat-699670322/"
                target="_blank"
                className="bg-[#1F2320] rounded-lg py-2  w-full text-center hover:bg-[#2A2E2B] hover:cursor-pointer"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/mariyahbhat123"
                target="_blank"
                className="bg-[#1F2320] rounded-lg w-full text-center py-2 hover:bg-[#2A2E2B] hover:cursor-pointer"
              >
                GitHub
              </a>
            </div>
          )}
          {isDesktop && (
            <>
              <a
                href="https://www.linkedin.com/in/mariyah-bhat-699670322/"
                target="_blank"
                className="bg-[#1F2320] rounded-lg py-2 w-56  text-center hover:bg-[#2A2E2B] hover:cursor-pointer"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/mariyahbhat123"
                target="_blank"
                className="bg-[#1F2320] rounded-lg text-center py-2 hover:bg-[#2A2E2B] hover:cursor-pointer w-56"
              >
                GitHub
              </a>
            </>
          )}
          <div className={`${isDesktop && "w-56"}`}>
            <a
              href="/resume/Mariyah_Bhat_Frontend_Developer_Resume.pdf"
              download="Mariyah_Bhat_Resume.pdf"
              className="bg-[#1F2320] hover:bg-[#2A2E2B] hover:cursor-pointer rounded-lg w-full  py-2 flex justify-center items-center "
            >
              <FiDownload className="mr-2.5" /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
