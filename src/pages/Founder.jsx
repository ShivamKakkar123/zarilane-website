import React from 'react';
import { motion } from 'framer-motion';

const Founder = () => {
  return (
    <motion.div
      className="page-container text-page founder-with-bg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background motif layer */}
      <div className="page-bg-motif" />

      <h1 className="page-title">Meet the Founder</h1>

      <div
        className="founder-profile"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '40px',
          marginBottom: '40px',
          flexWrap: 'wrap',
          position: 'relative',
          zIndex: 5,
        }}
      >
        <div style={{ flexShrink: 0 }}>
          <img
            src="https://adivoyhhwqevflxmtene.supabase.co/storage/v1/object/public/look-images/founder-photo.jpg"
            alt="Shivam Kakkar's Photo"
            style={{
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            }}
          />
        </div>
        <div style={{ position: 'relative', zIndex: 5 }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-primary)',
              marginTop: 0,
              fontSize: '1.8rem',
            }}
          >
            Shivam Kakkar
          </h2>
          <p style={{ color: '#777', fontStyle: 'italic', marginBottom: '20px' }}>
            Visionary Student Entrepreneur from BITS Pilani, Rajasthan
          </p>
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 5 }}>
        <p>
          Shivam Kakkar is the passionate founder behind Zeoraa, born out of his journey as a dedicated student entrepreneur at the prestigious BITS Pilani, Rajasthan. Combining rigorous engineering insights with his deep respect for Indian heritage, he aims to bridge the gap between age-old crafts and modern commerce.
        </p>

        <p>
          Zeoraa reflects his vision to preserve and celebrate traditional Indian artistry by leveraging technology and innovation. Each collection is curated thoughtfully, merging craftsmanship with contemporary design trends to appeal to a global audience seeking authentic handmade luxury.
        </p>

        <p>
          Through Zeoraa, Shivam is committed to uplifting artisans, empowering local communities, and capturing the timeless essence of India's rich culture in every piece. His entrepreneurial spirit is fueled by a desire to blend legacy with the future.
        </p>

        <p>
          “My experience at BITS Pilani taught me the importance of creating solutions that matter. Zeoraa is more than a business; it's my mission to connect the world with the heartbeat of Indian craftsmanship, one jewel at a time.”
        </p>
      </div>
    </motion.div>
  );
};

export default Founder;
