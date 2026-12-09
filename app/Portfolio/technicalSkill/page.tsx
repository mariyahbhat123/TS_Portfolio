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
    <div className={`flex flex-col  gap-y-8 lg:px-16  `}>
      <div>
        <div className={` space-y-2`}>
          <h1
            className={`uppercase text-[#A3E635] font-semibold ${isMobile ? "text-sm" : "text-base"}`}
          >
            Technical Skills
          </h1>
          <h1
            className={` font-semibold ${isMobile ? "text-3xl" : isTablet ? "text-4xl" : "text-5xl"}  `}
          >
            My Technical Toolbox
          </h1>
        </div>
      </div>
      {/* <div
        className={`space-y-8 ${isTablet || isDesktop ? "grid grid-cols-2 gap-8 " : ""} `}
      > */}
      {/* {technicalSkill.map((item, index) => (
          <div key={index} className="lg:h-[420px]">
            <Skills skill={item} isMobile={isMobile} />
          </div>
        ))}
      </div> */}

      {isMobile && (
        <div
          className={`${
            isTablet || isDesktop ? "grid grid-cols-2 gap-8" : "space-y-8"
          }`}
        >
          {technicalSkill.map((item, index) => (
            <Skills key={index} skill={item} isMobile={isMobile} />
          ))}
        </div>
      )}
      {isTablet || isDesktop ? (
        <div
          className={`${
            isTablet || isDesktop ? "grid grid-cols-2 gap-8" : "space-y-8"
          }`}
        >
          {technicalSkill.slice(0, 5).map((item, index) => (
            <Skills key={index} skill={item} isMobile={isMobile} />
          ))}
          <div className="space-y-8">
            {technicalSkill.slice(5).map((item, index) => (
              <Skills key={index} skill={item} isMobile={isMobile} />
            ))}
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

const technicalSkill = [
  {
    title: "Core Frontend",

    technologies: [
      "React.js",
      "Javascript (ES6+)",
      "HTML5",
      "CSS3",
      "React Hooks",
      "React Router",
    ],
  },
  {
    title: "UI and Styling",

    technologies: [
      "Tailwind CSS",
      "Recharts",
      "Responsive Design",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    title: "Frontend Concepts",

    technologies: [
      "Reusable Components",
      "Component-Based Architecture",
      "Role-Based Access Control",
      "CRUD Interfaces",
      "Form Validation",
    ],
  },
  {
    title: "API and Data",

    technologies: ["REST APIs", "Axios", "JSON", "Fetch API"],
  },
  {
    title: "Tools and Workflow",

    technologies: [
      "Git",
      "GitHub",
      "Postman",
      "Snyk",
      "Stripe (Test Mode)",
      "Agile/Scrum",
    ],
  },
  {
    title: "Basic Backend",

    technologies: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Currently Learning",

    technologies: ["Typescript", "Next.js"],
  },
];
interface Skill {
  title: string;

  technologies: string[];
}

const Skills = ({ skill, isMobile }: { skill: Skill; isMobile: boolean }) => {
  return (
    <div
      className="overflow-hidden rounded-xl bg-[#131614]  border border-[#2A2E2B]  shadow-lg p-4
     "
    >
      <div
        className={`${skill.title.toLocaleLowerCase() === "currently learning" && "flex justify-between items-center"}`}
      >
        <h1 className="text-xl font">{skill.title}</h1>
        {skill.title.toLocaleLowerCase() === "currently learning" && (
          <p className="text-lime-400 text-sm uppercase">In Progress</p>
        )}
      </div>
      <div className="flex flex-wrap gap-3  text-xs  mt-4 ">
        {skill.technologies.map((tech) => (
          <span
            key={tech}
            className={`rounded-full border border-[#2c322e] bg-[#202522] px-4 py-1 text-[#a0aaa2] transition-all duration-300 hover:border-lime-400/50 hover:text-lime-400 ${skill.title.toLocaleLowerCase() === "currently learning" ? "border-lime-400/50 text-lime-400" : ""}`}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
