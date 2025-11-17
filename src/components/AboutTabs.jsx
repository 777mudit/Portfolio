import React from "react";
import "./About.css";

export default function AboutTabs({ activeTab, setActiveTab }) {
  const tabs = [
    "Skills",
    "Portfolio",
    "Awards",
    "Education",
    "Experience",
  ];

  return (
    <div className="about-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`tab-button ${activeTab === tab ? "active" : ""}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
      <div
        className="tab-indicator"
        style={{ left: `${tabs.indexOf(activeTab) * 20}%` }}
      />
    </div>
  );
}
