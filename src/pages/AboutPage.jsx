// src/pages/AboutPage.jsx
import React from 'react';
import { motion } from 'framer-motion';

function AboutPage() {
  return (
    <motion.div 
      className="page-container text-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h1 className="page-title">Our Story</h1>
      <p>
        ZariLane was born from a simple idea: to bring the breathtaking beauty of Indian craftsmanship to the world, one piece of jewellery at a time. Based in the heart of Rajasthan, Pilani, we are surrounded by a rich heritage of art, culture, and royalty that inspires every design in our collection.
      </p>
      <p>
        We believe that exquisite jewellery shouldn't be reserved for just special occasions. It's a form of self-expression, a celebration of heritage, and a way to add a touch of sparkle to everyday life. That's why we meticulously curate and craft high-quality artificial jewellery that is both affordable and stunningly beautiful.
      </p>
      <p>
        From vibrant Meenakari to royal Kundan, each piece tells a story. We invite you to explore our collection and find the piece that tells yours.
      </p>
    </motion.div>
  );
}

export default AboutPage;