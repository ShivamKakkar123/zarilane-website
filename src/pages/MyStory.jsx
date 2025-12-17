import React from 'react';
import { motion } from 'framer-motion';

const MyStory = () => {
  return (
    <motion.div
      className="page-container text-page mystory-with-bg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background motif layer */}
      <div className="page-bg-motif" />

      <h1 className="page-title">The Zeoraa Journey: BITS Pilani Spirit & Indian Artistry</h1>

      <p>
        Zeoraa is the story of a dream nurtured at BITS Pilani and brought to life through unrelenting curiosity and a profound reverence for India’s cultural soul. Founded by Shivam Kakkar, Zeoraa is more than a brand — it is a mission to showcase the unparalleled elegance of India’s handmade jewellery, ethically sourced and curated for the modern connoisseur.
      </p>

      <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)', marginTop: '40px', marginBottom: '15px' }}>
        Campus Vision: Where Entrepreneurship Meets Heritage
      </h2>

      <p>
        Rooted in the halls of BITS Pilani, my journey shaped not just technical skills, but a philosophy of innovation harmonized with tradition. Across late-night hackathons and inspiring mentorship, I realized that genuine progress lies in connecting people, stories, and legacies.
      </p>

      <p>
        Zeoraa began with a question: <em>Why is Indian luxury so often defined by mass production or imported styles?</em> This led to a vision of redefining premium jewellery — not just as commerce, but as a tribute to our artisans and a celebration of hand-crafted authenticity.
      </p>

      <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)', marginTop: '40px', marginBottom: '15px' }}>
        The Artisan Odyssey: Sourcing Stories Across India
      </h2>

      <p>
        Zeoraa is a living map of India’s exquisite crafts. From Kundan workshops in Jaipur to Meenakari studios in Varanasi, from gold filigree artists in Bengal to tribal stone-setters in the Nilgiris — every step revealed the heart of our heritage. Each family, each artisan taught me the value of tradition passed hand-to-hand, piece by piece.
      </p>

      <p>
        I learned from masters chiselling intricate patterns, from women weaving heirloom Zari threads, from young designers merging legacy with modernity. Zeoraa never sources impersonally; our artisans are true partners, and every jewel is documented and celebrated as a story of craftsmanship.
      </p>

      <p>
        Building Zeoraa means fostering respect, trust, and fair payment for these creative souls. Our catalogue holds only what meets the highest standards of quality, culture, and elegance — luxury that's meaningful to wear as much as beautiful to behold.
      </p>

      <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)', marginTop: '40px', marginBottom: '15px' }}>
        Engineering the Premium Experience
      </h2>

      <p>
        With my background in software from BITS Pilani, I built Zeoraa to deliver transparency, security, and delight. Powered by Supabase and Stripe, our platform offers a seamless, trustable journey for customers and artisans alike. Fast, beautiful browsing meets rich storytelling — every order comes with a Certificate of Authenticity, lifetime care, and personal connections to our artisans.
      </p>

      <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)', marginTop: '40px', marginBottom: '15px' }}>
        The Zeoraa Promise: Heritage, Heart, Hospitality
      </h2>

      <ul style={{ listStyleType: 'disc', paddingLeft: '20px', lineHeight: '1.8' }}>
        <li><strong>From Campus to Country:</strong> Zeoraa was conceived at BITS Pilani, nurtured through artisan markets and studios across India.</li>
        <li><strong>Nationwide Sourcing:</strong> Every collection is handpicked, rooted in artisan story and integrity, never mass produced or rebranded.</li>
        <li><strong>Rooted Relationships:</strong> Price and partnership models ensure sustainable livelihoods and empowerment for every craftsperson.</li>
        <li><strong>Meticulous Engineering:</strong> Shop a curated, premium suite backed by cutting-edge tech and global delivery.</li>
        <li><strong>Cultural Trust:</strong> From unboxing to aftercare, every touchpoint honors your purchase and our heritage.</li>
      </ul>

      <p style={{ marginTop: '40px' }}>
        Thank you for joining the Zeoraa family. Every jewel you choose sustains centuries-old skills, celebrates India’s artistry, and connects you with a growing world of artisans and entrepreneurs bound by soul and sophistication.
      </p>
    </motion.div>
  );
};

export default MyStory;
