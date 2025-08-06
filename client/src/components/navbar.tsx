import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "backOut" }}
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
      style={{ 
        animation: scrolled ? "float 4s ease-in-out infinite" : "none" 
      }}
    >
      <div className="navbar-bg mx-4 rounded-2xl px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="hero-title-gradient">WeMen Styles</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-purple-400 transition-all duration-300 hover:scale-105"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-purple-400 transition-all duration-300 hover:scale-105"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("reviews")}
              className="hover:text-purple-400 transition-all duration-300 hover:scale-105"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="hover:text-purple-400 transition-all duration-300 hover:scale-105"
            >
              Our Work
            </button>
            <button
              onClick={() => scrollToSection("location")}
              className="hover:text-purple-400 transition-all duration-300 hover:scale-105"
            >
              Find Us
            </button>
          </div>
          
          <motion.a
            href="tel:+17148294692"
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-6 py-3 rounded-full font-semibold transition-all duration-500 glowing-border"
            whileHover={{ 
              scale: 1.1, 
              rotate: 2,
              boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)" 
            }}
            whileTap={{ scale: 0.95 }}
            style={{ animation: "pulse-glow 3s ease infinite" }}
          >
            <i className="fas fa-calendar-alt mr-2"></i>
            Book Now
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
}
