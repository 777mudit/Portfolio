import React, { useState } from "react";
import AboutTabs from "./AboutTabs.jsx";
import SkillsSection from "./sections/SkillsSection.jsx";
import PortfolioSection from "./sections/PortfolioSection.jsx";
import AwardsSection from "./sections/AwardsSection.jsx";
import EducationSection from "./sections/EducationSection.jsx";
import ExperienceSection from "./sections/ExperienceSection.jsx";
import "./About.css";

export default function About() {
  const [activeTab, setActiveTab] = useState("Skills");

  const renderContent = () => {
    switch (activeTab) {
      case "Skills":
        return <SkillsSection />;
      case "Portfolio":
        return <PortfolioSection />;
      case "Awards":
        return <AwardsSection />;
      case "Education":
        return <EducationSection />;
      case "Experience":
        return <ExperienceSection />;
      default:
        return <SkillsSection />;
    }
  };

  return (
    <section className="about-page" id="about">
      <h1 className="about-title">About Me</h1>
      <AboutTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="about-content fade-slide">{renderContent()}</div>
    </section>
  );
}
