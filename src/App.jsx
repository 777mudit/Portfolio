import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Admin from "./components/Admin.jsx";
import Blog from "./components/blog.jsx";
import "./index.css";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* 🌐 Public route */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <About />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* 🔒 Hidden Admin route */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </Router>
  );
}
