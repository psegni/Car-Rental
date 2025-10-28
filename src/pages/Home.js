import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Clients from "../components/Clients";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Review from "../components/Review";
import Contact from "../components/Contact";

import {
  Megaphone,
  Search,
  Share2,
  Video,
  Target,
  Mail,
  PenTool,
  BarChart3,
  ArrowRight,
  Quote,
  CheckCircle,
  Linkedin,
  Instagram,
} from "lucide-react"; // Replaced Facebook & Twitter with LinkedIn
import { FaTiktok } from "react-icons/fa"; // TikTok icon

import digitalBG from "../BGdigital.mp4";

const Home = () => {
  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // 🌐 Updated buzzwords to match a technology-driven digital marketing company
  const buzzwords = [
    "Innovative Software Solutions",
    "AI-Powered Experiences",
    "Seamless Mobile Applications",
    "Smart Web Platforms",
    "Digital Growth Strategies",
    "Creative UI/UX Design",
    "Next-Gen Marketing",
  ];

  useEffect(() => {
    const current = buzzwords[wordIndex % buzzwords.length];
    const speed = isDeleting ? 50 : 100;
    const timeout = setTimeout(() => {
      const next = isDeleting
        ? current.slice(0, displayText.length - 1)
        : current.slice(0, displayText.length + 1);
      setDisplayText(next);
      if (!isDeleting && next === current) {
        setTimeout(() => setIsDeleting(true), 900);
      } else if (isDeleting && next === "") {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % buzzwords.length);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [buzzwords, wordIndex, displayText, isDeleting]);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden py-24 bg-black h-screen flex items-center justify-center"
      >
        <div className="absolute inset-0">
          <video
            src={digitalBG}
            autoPlay
            loop
            muted
            className="w-full h-full object-cover"
            style={{ position: "absolute", top: 0, left: 0 }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold mb-4 text-white leading-tight"
          >
            Building the Future of Technology <br />
            with{" "}
            <span className="text-teal-600 dark:text-teal-400">
              {displayText}
            </span>
          </motion.h1>

          {/* Social Media Icons */}
          <div className="flex justify-center space-x-6 mb-6 mt-4">
            <Link to="#" aria-label="LinkedIn">
              <Linkedin className="text-white hover:text-teal-400 transition-colors" />
            </Link>
            <Link to="#" aria-label="TikTok">
              <FaTiktok className="text-white hover:text-teal-400 text-[22px]" />
            </Link>
            <Link to="#" aria-label="Instagram">
              <Instagram className="text-white hover:text-teal-400 transition-colors" />
            </Link>
          </div>

          {/* Buttons */}
          <div className="flex justify-center space-x-4 mb-4">
            <Link
              to="/contact"
              className="flex items-center bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              <Mail className="mr-2" /> Contact Us
            </Link>
            <Link
              to="/about"
              className="flex items-center bg-gray-300 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-400 transition-colors"
            >
              <Search className="mr-2" /> Discover
            </Link>
          </div>

          {/* Company Slogan */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-teal-400 text-lg font-semibold tracking-wide mt-2"
          >
            ACCURATE SMART DIGITALS
          </motion.p>
        </div>
      </motion.section>

      {/* Other Sections */}
      <Clients />
      <Services />
      <Projects />
      <Review />
      <Contact />
    </div>
  );
};

export default Home;
