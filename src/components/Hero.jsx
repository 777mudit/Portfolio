import React from "react";
import FloatingShapes from "./FloatingShapes.jsx";
import "./Hero.css";
import myPhoto from "../assets/mudit_logo.jpg";

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Assuming FloatingShapes handles its own positioning absolutely */}
      <FloatingShapes />
      
      <div className="hero-overlay-gradient"></div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="stagger-1">
              Hey, I’m <span className="name-highlight">Mudit</span> <span className="wave-emoji">👋</span>
            </h1>
            <h2 className="stagger-2">
              Creative Web Developer
            </h2>
            <p className="stagger-3">
              I craft beautiful, responsive web experiences and explore how <span className="text-accent">AI</span> can make them smarter and more human.
            </p>
            <div className="hero-buttons stagger-4">
              <a href="#projects" className="btn primary">
                View My Work <span className="btn-arrow">→</span>
              </a>
              <a href="#about" className="btn secondary">
                More About Me
              </a>
            </div>
          </div>

          <div className="hero-visual stagger-3">
            <div className="photo-wrapper">
               <div className="photo-glow"></div>
               <img src={myPhoto} alt="Mudit" className="profile-photo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}