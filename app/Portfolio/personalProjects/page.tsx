import React from "react";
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
      <div className="space-y-8 lg:grid lg:grid-cols-2 lg:gap-8 ">
        {personalProject.map((item, index) => (
          <div key={index} className="lg:h-[420px]">
            <Projects project={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

const personalProject = [
  {
    screenshot: "",
    title: "Student Space Rentals (SSR)",
    description:
      "Built a MERN stack rental application supporting property discovery, search and booking management",
    points: [
      "Property search and filtering by location, price and availabilty.",
      "User authentication.",
      "Booking management for tenants and landlords.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    screenshot: "",
    title: "Project Two",
    description:
      "Developed responsive frontend interfaces and reusable components.",
    points: [
      "Created reusable React components.",
      "Integrated REST APIs.",
      "Improved responsive layouts and user experience.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    screenshot: "",
    title: "Project Three",
    description: "Worked on frontend dashboard functionality.",
    points: [
      "Built interactive UI components.",
      "Implemented dynamic data rendering.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    screenshot: "",
    title: "Project Four",
    description: "Contributed to frontend development.",
    points: [
      "Developed responsive pages.",
      "Integrated frontend functionality with backend APIs.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
];
interface Project {
  screenshot?: string;
  title: string;
  description: string;
  points: string[];
  technologies: string[];
}

const Projects = ({ project }: { project: Project }) => {
  return (
    <div
      className="overflow-hidden rounded-xl  border border-[#2A2E2B]  shadow-lg h-full
     "
    >
      <div className="bg-[#2A2E2B]  m-2 p-4 h-36 flex justify-center  items-center rounded-xl ">
        {project.screenshot !== "" ? (
          <img></img>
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
