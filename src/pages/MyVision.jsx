import React from 'react';
import { motion } from 'framer-motion';

const MyVision = () => {
  return (
    <motion.div
      className="page-container text-page myvision-with-bg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background motif layer */}
      <div className="page-bg-motif" />

      <h1 className="page-title">My Vision for Zeoraa</h1>

      <p>
        Zeoraa was created with a heartfelt belief: Authentic Indian craftsmanship deserves to be revered globally. Our vision transcends traditional retail—we strive to build a sustainable, accessible platform where heritage, ethical practice, and modern elegance coexist harmoniously.
      </p>

      <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)', marginTop: '40px', marginBottom: '15px' }}>
        Our Three Pillars
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 5,
      }}>
        <div style={{
          padding: '20px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ color: 'var(--color-primary)', fontSize: '1.4rem' }}>Empowering Artisans</h3>
          <p style={{ fontSize: '1rem', color: '#555' }}>
            We collaborate directly with India’s skilled craftspeople, ensuring fair wages, sustainable livelihoods, and a vibrant marketplace for their time-honoured artistry.
          </p>
        </div>
        <div style={{
          padding: '20px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ color: 'var(--color-primary)', fontSize: '1.4rem' }}>Sustainability & Ethics</h3>
          <p style={{ fontSize: '1rem', color: '#555' }}>
            Zeoraa is committed to eco-friendly materials and ethical sourcing, creating luxury jewellery that honors both the planet and the traditions it springs from.
          </p>
        </div>
        <div style={{
          padding: '20px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ color: 'var(--color-primary)', fontSize: '1.4rem' }}>Global Connection</h3>
          <p style={{ fontSize: '1rem', color: '#555' }}>
            We bring the rich legacy of Indian craftsmanship to the world stage, fostering appreciation across cultures and generations.
          </p>
        </div>
      </div>

      <p style={{ marginTop: '40px', position: 'relative', zIndex: 5 }}>
        At Zeoraa, we strive for jewellery that tells a story—a story of passion, patience, and promise. Thank you for joining us as we craft not just adornments, but shared histories and future legacies.
      </p>
    </motion.div>
  );
};

export default MyVision;
