import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" id="about">
      © {new Date().getFullYear()} Mudit Agrawal | Made with ❤️ and JavaScript
    </footer>
  );
}
