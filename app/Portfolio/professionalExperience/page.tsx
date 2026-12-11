"use client";

import React, { useState } from "react";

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
            Experience
          </h1>
          <h1
            className={` font-semibold ${isMobile ? "text-3xl" : isTablet ? "text-4xl" : "text-5xl"}  `}
          >
            Professional Experience
          </h1>
        </div>
      </div>
      <div>
        <ExperienceTimeline
          isMobile={isMobile}
          isTablet={isTablet}
          isDesktop={isDesktop}
        />
      </div>
    </div>
  );
}

interface Project {
  title: string;
  description: string;
  points: string[];
}

const experiences = [
  {
    role: "UI Developer (React.js)",
    team: "Agile Team",
    company: "AeroAegis Pvt. Ltd.",
    duration: "December 2024 - March 2026",
    description:
      "Worked on frontend development for four company projects using React.js, building dashboards, role-based interfaces, reusable components, billing pages and chat features while collaborating with backend engineers in an Agile team.",
    projects: [
      {
        title: "Maturity Spectrum 360",
        description:
          "Developed React-based dashboard functionality for assessment scoring, maturity progression, badges, role-based access and user management.",
        points: [
          "Built interactive dashboard widgets displaying assessment scores, maturity progression and badges with expandable details.",
          "Implemented role-based UI for Admin, Resource Owner, Member and External Partner, controlling screen and action visibility based on roles returned by the login API.",
          "Developed user management tables with API-fetched data, client-side search, pagination and add/edit/delete modals with form validation.",
          "Integrated REST APIs using Axios with loading and error states, and debugged integration issues in collaboration with backend engineers.",
          "Built the billing interface and integrated Stripe card forms in test mode.",
          "Created reusable components, including modals for CRUD operations and cards for displaying dashboard data.",
          "Performed Snyk scans, reported vulnerabilities to backend engineers and fixed identified frontend issues.",
        ],
      },
      {
        title: "SmartChaosLab",
        description:
          "Developed interactive dashboards for visualizing system performance and stress-test metrics using React.js and Recharts.",
        points: [
          "Built dashboard widgets using Recharts line charts to visualize system performance and stress-test metrics from backend API data.",
          "Developed reusable, API-driven components shared across multiple dashboard views.",
          "Collaborated with backend engineers to verify API data and ensure accurate dashboard visualizations.",
        ],
      },
      {
        title: "AeroGenix Fabric",
        description:
          "Developed frontend features for an AI-powered chat platform, including conversation management, AI response rendering, configuration pages and billing interfaces.",
        points: [
          "Built message history, chat search modal and new-chat functionality for managing conversations.",
          "Implemented AI response rendering using ReactMarkdown, supporting code blocks and numbered lists.",
          "Developed the sidebar, header, configuration modal and Overview, Research and Handoff pages.",
          "Implemented handoff configuration settings, including destination, channel, escalation message templates and auto-handoff toggle.",
          "Built an API documentation page featuring categorized endpoints, search, HTTP method filters and Request, Response and Code Examples tabs.",
          "Developed the billing page with Overview, Plans and Invoices tabs, monthly/annual plan switching and Stripe card form integration in test mode.",
        ],
      },
      {
        title: "AeroAegis Corporate Website",
        description:
          "Contributed to the development of the company's corporate website using React.js and Tailwind CSS.",
        points: [
          "Developed the contact form with form validation.",
          "Built the website footer and several pages within the Services section.",
          "Participated in Agile sprints and peer code reviews.",
        ],
      },
    ],
  },
];

function ProjectAccordion({
  index,
  project,
}: {
  index: number;
  project: Project;
}) {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <div
      className="overflow-hidden rounded-xl  border border-[#2A2E2B]  shadow-lg
     "
    >
      {/* Accordion Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-4 px-3 py-4 text-left transition-colors hover:bg-white/[0.03] hover:cursor-pointer sm:px-4"
      >
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="font-mono text-sm font-semibold text-[#A3E635]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="font-mono text-xs tracking-wider text-[#A0A89E]">
              COMPANY PROJECT
            </span>
          </div>

          <h3 className="text-base font-medium text-[#F2F4F0] sm:text-lg">
            {project.title}
          </h3>
        </div>

        {/* Chevron */}
        <svg
          className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Accordion Content */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#303431] px-3 py-4 sm:px-4">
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
        </div>
      </div>
    </div>
  );
}

function ExperienceTimeline({
  isMobile,
  isTablet,
  isDesktop,
}: {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}) {
  return (
    <section className="min-h-screen   text-white ">
      <div className="mx-auto ">
        {/* Timeline */}
        <div className="relative border-l-2  border-[#2A2E2B] pl-5 sm:pl-10">
          {experiences.map((experience, index) => (
            <div key={index} className="relative ">
              {/* Timeline Dot */}
              <span className="absolute md:-left-[46px] top-7 h-2.5 w-2.5 rounded-full border-2 border-[#A3E635] bg-[#A3E635] shadow-[0_0_14px_rgba(163,230,53,0.4)] -left-[27px]" />

              {/* Experience Card */}
              <div className="rounded-xl border border-[#2A2E2B] p-4 shadow-lg sm:p-6 bg-[#181B19] ">
                <div className={`md:flex md:items-center md:justify-between`}>
                  {" "}
                  <div>
                    <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                      {experience.role}
                    </h3>
                    {/* Team Badge */}
                    <div className="mt-3 inline-flex rounded-full bg-[#1F2320] px-3 py-1">
                      <span className="font-mono text-xs tracking-wider text-[#A0A89E]">
                        {experience.team}
                      </span>
                    </div>
                    <h4 className="mt-3 text-lg font-semibold text-[#A3E635]">
                      {experience.company}
                    </h4>
                  </div>
                  {!isMobile && (
                    <div>
                      <p className="mt-2 font-mono text-sm text-[#A0A89E]">
                        {experience.duration}
                      </p>
                    </div>
                  )}
                </div>
                {isMobile && (
                  <p className="mt-2 font-mono text-sm text-[#A0A89E]">
                    {experience.duration}
                  </p>
                )}
                <p className="mt-3 text-sm leading-7 text-[#A0A89E] sm:text-base">
                  {experience.description}
                </p>{" "}
                {/* Divider */}
                <div className="my-6 border-t border-[#303431]" />
                {/* Projects */}
                <div className="space-y-3">
                  {experience.projects.map((project, i) => (
                    <ProjectAccordion key={i} project={project} index={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
