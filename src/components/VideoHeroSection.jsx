import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// IMPORTANT: You MUST import your logo file here. 
// Assuming the logo is saved as zeoraa-text-logo.png in an accessible folder:
import ZeoraaTextLogo from '../assets/trans_zeoraa.png'; 

// Hero Section component for Zeoraa: Handmade Luxury
function VideoHeroSection({ videoSrc, productImage, headline, subheadline, ctaText, onCtaClick }) {
  // Responsive state for mobile
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Styles
  const sectionStyle = {
    position: 'relative',
    height: isMobile ? '60vh' : '550px',
    overflow: 'hidden',
    borderRadius: '16px',
    marginBottom: '3rem',
    width: '100%',
  };

  const contentContainerStyle = {
    position: 'relative',
    zIndex: 5,
    height: '100%',
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    justifyContent: isMobile ? 'center' : 'space-between',
    alignItems: 'center',
    padding: isMobile ? '2rem 1.5rem' : '0 6rem',
    textAlign: isMobile ? 'center' : 'left',
    color: '#fff',
    fontFamily: "'Playfair Display', serif",
    fontWeight: 600,
  };

  const textContainerStyle = {
    maxWidth: isMobile ? '90%' : 600,
    order: isMobile ? 2 : 1,
  };

  const headlineStyle = {
    fontSize: isMobile ? '2.2rem' : '3.5rem',
    marginBottom: '0.5rem',
    textShadow: '0 0 15px rgba(0,0,0,0.9)',
    lineHeight: 1.1,
    letterSpacing: isMobile ? '1px' : '2px',
    color: '#D4AF37', // Deep, luxurious gold for headline
  };

  const subheadlineStyle = {
    fontSize: isMobile ? '1rem' : '1.35rem',
    marginBottom: '1.8rem',
    fontWeight: 400,
    textShadow: '1px 1px 6px rgba(0,0,0,0.44)',
    color: '#F0F0F0', // Soft off-white/cream for subheadline
  };

  // Gradient button matching logo blend: burgundy → gold → purple → teal
  const gradientBackground = 'linear-gradient(90deg, #9C493F 0%, #CCA745 35%, #6B3772 65%, #20797D 100%)';
  const gradientHover = 'linear-gradient(90deg, #CCA745 0%, #9C493F 60%, #20797D 100%)';
  const ctaStyle = {
    padding: isMobile ? '0.75rem 2.5rem' : '1rem 3rem',
    borderRadius: '40px',
    background: gradientBackground,
    border: '1.5px solid #CCA745',
    color: '#fff', // White text
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: isMobile ? '1rem' : '1.15rem',
    boxShadow: '0 4px 18px rgba(160, 124, 79, 0.14)',
    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
  };
  // Hover effect for CTA with gold accent
  const ctaHover = (e) => {
    e.currentTarget.style.background = gradientHover;
    e.currentTarget.style.color = '#fff';
    e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
  };
  const ctaLeave = (e) => {
    e.currentTarget.style.background = gradientBackground;
    e.currentTarget.style.color = '#fff';
    e.currentTarget.style.transform = 'none';
  };

  const productImageStyle = {
    borderRadius: '12px',
    display: isMobile ? 'none' : 'block',
    width: '380px',
    boxShadow: '0 12px 30px rgba(100, 78, 45, 0.75)',
    order: 3,
  };

  // NEW STYLE: Logo Watermark in the bottom right corner
 const logoWatermarkStyle = {
    position: 'absolute',
    bottom: isMobile ? '10px' : '20px',
    right: isMobile ? '10px' : '20px',
    zIndex: 10,
    width: 'auto',
    // INCREASED SIZE SIGNIFICANTLY (was 30px / 45px)
    height: isMobile ? '110px' : '150px', 
    opacity: 0.9,
    filter: 'drop-shadow(0 0 5px rgba(0, 0, 0, 0.7))', // Slightly stronger shadow
    pointerEvents: 'none',
};

  return (
    <section style={sectionStyle}>
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          minWidth: '100%',
          minHeight: '100%',
          width: 'auto',
          height: 'auto',
          transform: 'translate(-50%, -50%)',
          objectFit: 'cover',
          zIndex: 1,
          filter: 'brightness(0.55) saturate(1.1)',
        }}
        src={videoSrc}
      />
      {/* Cream motif overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(251, 241, 208, 0.2) url("/images/subtle-texture.png") repeat',
          mixBlendMode: 'soft-light',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      
      {/* NEW: Zeoraa Logo Watermark */}
      <img
          src={ZeoraaTextLogo}
          alt="Zeoraa Logo Watermark"
          style={logoWatermarkStyle}
      />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={contentContainerStyle}
      >
        {/* Headline & CTA */}
        <div style={textContainerStyle}>
          <h1 style={headlineStyle}>{headline}</h1>
          <p style={subheadlineStyle}>{subheadline}</p>
          <button
            onClick={onCtaClick}
            style={ctaStyle}
            onMouseEnter={ctaHover}
            onMouseLeave={ctaLeave}
          >
            {ctaText}
          </button>
        </div>
        {/* Product image, desktop only */}
        {productImage && (
          <motion.img
            src={productImage}
            alt="Handmade luxury piece"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 1.2, ease: 'easeOut' }}
            style={productImageStyle}
          />
        )}
      </motion.div>
    </section>
  );
}

export default VideoHeroSection;