import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Confetti from "react-confetti";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isConfetti, setIsConfetti] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [funnyText, setFunnyText] = useState("Preparing quantum circuits...");

  const funnyLines = [
    "🤖 Teaching the AI to care...",
    "⚙️ Negotiating with digital monks...",
    "📡 Sending your message through space...",
    "💾 Compressing human emotions...",
    "🧠 Convincing ChatGPT to behave...",
    "☕ Brewing some code and coffee...",
    "🔮 Consulting the algorithmic oracle...",
  ];

  useEffect(() => {
    let interval;
    if (isLoading) {
      interval = setInterval(() => {
        const randomLine =
          funnyLines[Math.floor(Math.random() * funnyLines.length)];
        setFunnyText(randomLine);
      }, 1500);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    };

    try {
     await emailjs.send(
        "service_bf0fshu",
        "template_ss6t8md",
        templateParams,
        "bykhTWLPt26I36rQ0"
      );

      await axios.post("http://localhost:5000/api/contact", formData);

      toast.success("Message sent successfully 🎉");
      setIsConfetti(true);
      setTimeout(() => setIsConfetti(false), 4000);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      toast.error("Oops! Something broke in the matrix 💥");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      {isConfetti && <Confetti />}
      <Toaster position="top-center" />

      {isLoading && (
  <div className="loading-overlay">
    <div className="funny-loader">
      {/* 🤖 Robot Animation */}
      <svg
        className="robot"
        width="90"
        height="90"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Head */}
        <rect
          x="25"
          y="20"
          width="50"
          height="35"
          rx="10"
          fill="#5fa8d3"
          stroke="#89c2ff"
          strokeWidth="3"
        />
        {/* Eyes */}
        <circle cx="40" cy="37" r="5" fill="#fff" />
        <circle cx="60" cy="37" r="5" fill="#fff" />
        {/* Smile */}
        <path
          d="M40 45 Q50 55 60 45"
          stroke="#fff"
          strokeWidth="3"
          fill="transparent"
          strokeLinecap="round"
        />
        {/* Antenna */}
        <line
          x1="50"
          y1="15"
          x2="50"
          y2="20"
          stroke="#5fa8d3"
          strokeWidth="3"
        />
        <circle
          className="antenna"
          cx="50"
          cy="12"
          r="4"
          fill="#5fa8d3"
          stroke="#89c2ff"
          strokeWidth="2"
        />
      </svg>

      <div className="loader-blob"></div>
      <p className="funny-text">{funnyText}</p>
    </div>
  </div>
)}

      <h2 className="contact-title">Let’s Connect</h2>
      <p className="contact-subtitle">
        Have a project, an idea, or just want to talk tech and philosophy?
      </p>

      <div className="contact-container">
        {/* Info Section */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>I’d love to hear from you — feel free to drop me a message!</p>
          <ul className="contact-list">
            <li>
              <i className="fa-solid fa-envelope"></i>
              <a href="mailto:youremail@example.com">youremail@example.com</a>
            </li>
            <li>
              <i className="fa-brands fa-linkedin"></i>
              <a href="https://linkedin.com/in/yourprofile" target="_blank">
                LinkedIn
              </a>
            </li>
            <li>
              <i className="fa-brands fa-github"></i>
              <a href="https://github.com/yourusername" target="_blank">
                GitHub
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="contact-btn" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
