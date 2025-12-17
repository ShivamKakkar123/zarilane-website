// src/components/SplashScreen.jsx
import React from 'react';
import { motion } from 'framer-motion';

// --- 1. IMPORT YOUR CORRECT LOGO ---
import correctLogo from '../assets/zeoraa-logo.png'; // Make sure this path is correct!

// --- 2. IMPORT THE CSS FILE ---
import './SplashScreen.css'; 

function SplashScreen() {
  // Animation for the container (fade out)
  const splashVariants = {
    exit: {
      opacity: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  };

  // Animation for the logo (fade in and move up)
  const logoVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className="splash-screen"
      variants={splashVariants}
      exit="exit"
    >
      {/* --- 3. USE YOUR LOGO IMAGE --- */}
      {/* We replaced the old h1 and p tags with this one motion.img */}
      <motion.img
        src={correctLogo}
        alt="ZariLane Logo"
        className="splash-logo"
        variants={logoVariants}
        initial="initial"
        animate="animate"
      />
    </motion.div>
  );
}

export default SplashScreen;