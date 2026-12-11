"use client";

import React, { useEffect, useState } from "react";
import { FaImage } from "react-icons/fa";

export default function page({
  isMobile,
  isTablet,
  isDesktop,
}: {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}) {
  const [isOdd, setIsOdd] = useState(false);
  const checkIsOdd = () => {
    if (personalProject.length % 2 !== 0) {
      setIsOdd(true);
    } else {
      setIsOdd(true);
    }
  };

  useEffect(() => {
    checkIsOdd();
  }, []);
  return (
    <div className={`flex flex-col  gap-y-8 lg:px-16  `}>
      <div>
        <div className={` space-y-2`}>
          <h1
            className={`uppercase text-[#A3E635] font-semibold ${isMobile ? "text-sm" : "text-base"}`}
          >
            Personal Projects
          </h1>
          <h1
            className={` font-semibold ${isMobile ? "text-3xl" : isTablet ? "text-4xl" : "text-5xl"}  `}
          >
            Things I've built.
          </h1>
        </div>
      </div>
      <div className={`space-y-8 lg:grid lg:grid-cols-2 lg:gap-8   `}>
        {personalProject.map((item, index) => {
          let isLast = personalProject.length - 1 === index;
          return (
            <div
              key={index}
              className={` ${isOdd && isLast && isDesktop ? "col-span-2" : ""}`}
            >
              <Projects
                project={item}
                isLast={isLast}
                isOdd={isOdd}
                isDesktop={isDesktop}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

const personalProject = [
  {
    screenshot: "/projects/Ssr.png",
    title: "Student Space Rentals (SSR)",
    description:
      "Built a MERN stack rental application supporting property discovery, search and booking management.",
    points: [
      "Implemented property filtering by location, price and availability.",
      "Developed user authentication functionality.",
      "Implemented booking workflows for rental management.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    screenshot: "/projects/QuizGk.png",
    title: "QuizGK",
    description:
      "Built a React-based quiz application with live scoring and backend functionality for question management and score tracking.",
    points: [
      "Developed an interactive quiz application using React.js.",
      "Implemented live scoring functionality.",
      "Built backend logic for question management and score tracking.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    screenshot: "/projects/Portfolio.png",
    title: "Personal Portfolio Website",
    description:
      "Developed a responsive personal portfolio using Next.js, React.js and TypeScript to showcase professional experience, technical skills and personal projects.",
    points: [
      "Built reusable components and responsive layouts using React.js and Tailwind CSS.",
      "Used Redux Toolkit for state management.",
      "Designed the portfolio interface using Google Stitch and implemented the design with Next.js and TypeScript.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
  },
];

interface Project {
  screenshot?: string;
  title: string;
  description: string;
  points: string[];
  technologies: string[];
}

const Projects = ({
  project,
  isLast,
  isOdd,
  isDesktop,
}: {
  project: Project;
  isLast: boolean;
  isOdd: boolean;
  isDesktop: boolean;
}) => {
  return (
    <div
      className={`overflow-hidden rounded-xl  border border-[#2A2E2B]  shadow-lg  ${isLast && isOdd && isDesktop ? "grid grid-cols-2" : "h-full"}`}
    >
      <div
        className={`bg-[#2A2E2B]   flex justify-center  items-center rounded-xl ${isLast && isOdd && isDesktop ? "mx-4 my-6" : " h-36 m-2"}`}
      >
        {project.screenshot !== "" ? (
          <img
            src={project.screenshot}
            className={`w-full  rounded-xl ${isOdd && isLast ? "" : "h-36"} `}
          ></img>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
              <FaImage className="text-[#A3E635]" />
            </div>
            <p className="text-sm text-[#A0A89E] ">
              Screenshot Placeholder - {project.title}
            </p>
          </div>
        )}
      </div>
      <div className="overflow-hidden bg-[#2A2E2B] h-full  px-3 py-4 sm:px-4  space-y-4">
        <div className="space-y-2">
          <p className={`uppercase text-[#A3E635] font-semibold text-xs`}>
            Personal Project
          </p>
          <h1 className={` font-semibold text-xl`}>{project.title}</h1>
        </div>
        <div className=" ">
          <p className="mb-3 text-sm leading-7 text-[#A0A89E] sm:text-base">
            {project.description}
          </p>

          <ul className="space-y-3">
            {project.points.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-7 text-[#A0A89E] sm:text-base"
              >
                <span className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-[#A3E635]" />

                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-3  text-sm  ">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#2c322e] bg-[#202522] px-4 py-1 text-[#a0aaa2] transition-all duration-300 hover:border-lime-400/50 hover:text-lime-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
