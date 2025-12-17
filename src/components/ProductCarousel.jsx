import React from 'react';
import { motion } from 'framer-motion';

// This component now receives the *full* ProductCards as `children`
function ProductCarousel({ title, children }) {
  if (!children) {
    return null; // Don't render if no products
  }

  return (
    <div className="product-carousel-section">
      <h2 className="section-title">{title}</h2>
      <div className="carousel-container">
        <motion.div
          className="carousel-track"
          drag="x" // Enables drag-to-scroll on desktop/mobile
          dragConstraints={{ right: 0, left: -1500 }} // Adjust 'left' as needed
          whileTap={{ cursor: "grabbing" }}
        >
          {children} {/* This is where all your ProductCards will go */}
        </motion.div>
      </div>
    </div>
  );
}

export default ProductCarousel;