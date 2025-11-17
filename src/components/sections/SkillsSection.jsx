import React, { useEffect } from "react";
import "./SkillsSection.css";

export default function SkillsSection() {
  useEffect(() => {
    const bars = document.querySelectorAll(".skill-progress span");
    bars.forEach((bar) => {
      const width = bar.getAttribute("data-width");
      setTimeout(() => {
        bar.style.width = width;
      }, 200);
    });
  }, []);

  return (
    <div className="skills-section">
      <h2 className="section-title">Skills</h2>
      <p className="section-intro">
        I’m passionate about blending logic and creativity — crafting intuitive web experiences and exploring AI-driven technologies.
      </p>

      <div className="skills-grid">
        {/* FRONTEND */}
        <div className="skill-card fade-in">
          <h3>🖥️ Frontend</h3>
          <div className="skill-item">
            <span>React.js</span>
            <div className="skill-progress"><span data-width="90%"></span></div>
          </div>
          <div className="skill-item">
            <span>JavaScript (ES6+)</span>
            <div className="skill-progress"><span data-width="85%"></span></div>
          </div>
          <div className="skill-item">
            <span>HTML & CSS</span>
            <div className="skill-progress"><span data-width="95%"></span></div>
          </div>
        </div>

        {/* BACKEND */}
        <div className="skill-card fade-in">
          <h3>⚙️ Backend</h3>
          <div className="skill-item">
            <span>Node.js</span>
            <div className="skill-progress"><span data-width="80%"></span></div>
          </div>
          <div className="skill-item">
            <span>Express.js</span>
            <div className="skill-progress"><span data-width="75%"></span></div>
          </div>
          <div className="skill-item">
            <span>MongoDB</span>
            <div className="skill-progress"><span data-width="85%"></span></div>
          </div>
        </div>

        {/* AI / TOOLS */}
        <div className="skill-card fade-in">
          <h3>🤖 AI & Tools</h3>
          <div className="skill-item">
            <span>Python (ML/AI)</span>
            <div className="skill-progress"><span data-width="80%"></span></div>
          </div>
          <div className="skill-item">
            <span>Git / GitHub</span>
            <div className="skill-progress"><span data-width="85%"></span></div>
          </div>
          <div className="skill-item">
            <span>Figma / Canva</span>
            <div className="skill-progress"><span data-width="70%"></span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
