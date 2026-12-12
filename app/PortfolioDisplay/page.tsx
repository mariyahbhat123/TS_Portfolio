"use client";
import React, { useState, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { setActiveSection } from "@/features/navigation/navgationSlice";
import Navbar from "../Components/navbar/page";
import Intro from "../Portfolio/intro/page";
import About from "../Portfolio/about/page";
import ProfessionalExperience from "../Portfolio/professionalExperience/page";
import PersonalProjects from "../Portfolio/personalProjects/page";
import TechnicalSkill from "../Portfolio/technicalSkill/page";
import Education from "../Portfolio/education/page";
import Certificate from "../Portfolio/certificate/page";
import Contact from "../Portfolio/contact/page";
import Footer from "../Components/footer/page";
import NavigationModal from "../Components/dropdownModal/page";
import type { NavigationRefs } from "../Components/navbar/page";
import PortfolioSkeleton from "../Components/portfolioSkeleton/page";

export default function page() {
  const [windowWidth, setWindowWidth] = useState<number>(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const dispatch = useAppDispatch();

  const activeSection = useAppSelector(
    (state) => state.navigation.activeSection,
  );

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowWidth > 0 && windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isDesktop = windowWidth >= 1024;

  const navigationRefs = {
    home: homeRef,
    about: aboutRef,
    skills: skillsRef,
    projects: projectsRef,
    contact: contactRef,
    experience: experienceRef,
    education: educationRef,
  };

  const handleNavigation = (section: keyof NavigationRefs) => {
    navigationRefs[section].current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    dispatch(setActiveSection(section));
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <PortfolioSkeleton />;
  }

  return (
    <div>
      <Navbar
        isMobile={isMobile}
        isTablet={isTablet}
        isDesktop={isDesktop}
        navigationRefs={navigationRefs}
        onMenuOpen={() => setIsMenuOpen(!isMenuOpen)}
        isMenuOpen={isMenuOpen}
      />
      {isMenuOpen && isDesktop ? (
        <div className="fixed inset-0 z-50 top-[50px]   bg-black/70 flex items-center justify-center p-4">
          <NavigationModal
            isOpen={isMenuOpen}
            activeSection={activeSection}
            onNavigate={handleNavigation}
          />
        </div>
      ) : (
        ""
      )}
      <main className="">
        <div className="px-6 py-10" ref={homeRef} id="home">
          <Intro
            isMobile={isMobile}
            isTablet={isTablet}
            isDesktop={isDesktop}
            onNavigate={handleNavigation}
          />
        </div>
        <hr className="border-[#A0A89E] border-opacity-20" />
        <div className="px-6 py-10" ref={aboutRef} id="about">
          <About
            isMobile={isMobile}
            isTablet={isTablet}
            isDesktop={isDesktop}
          />
        </div>
        <hr className="border-[#A0A89E] border-opacity-20" />
        <div className="px-6 py-10" ref={experienceRef} id="experience">
          <ProfessionalExperience
            isMobile={isMobile}
            isTablet={isTablet}
            isDesktop={isDesktop}
          />
        </div>
        <hr className="border-[#A0A89E] border-opacity-20" />
        <div className="px-6 py-10" ref={projectsRef} id="projects">
          <PersonalProjects
            isMobile={isMobile}
            isTablet={isTablet}
            isDesktop={isDesktop}
          />
        </div>
        <hr className="border-[#A0A89E] border-opacity-20" />
        <div className="px-6 py-10" ref={skillsRef} id="skills">
          <TechnicalSkill
            isMobile={isMobile}
            isTablet={isTablet}
            isDesktop={isDesktop}
          />
        </div>
        <hr className="border-[#A0A89E] border-opacity-20" />
        <div
          className={` py-10  ${isMobile || isTablet ? "space-y-10 px-6" : "grid grid-cols-2 gap-8 items-stretch px-22"}`}
          ref={educationRef}
          id="education"
        >
          <Education
            isMobile={isMobile}
            isTablet={isTablet}
            isDesktop={isDesktop}
          />
          <Certificate
            isMobile={isMobile}
            isTablet={isTablet}
            isDesktop={isDesktop}
          />
        </div>
        <hr className="border-[#A0A89E] border-opacity-20" />
        <div className="px-6 py-10" ref={contactRef} id="contact">
          <Contact
            isMobile={isMobile}
            isTablet={isTablet}
            isDesktop={isDesktop}
          />
        </div>
      </main>
      <footer>
        <Footer isMobile={isMobile} isTablet={isTablet} isDesktop={isDesktop} />
      </footer>
    </div>
  );
}
