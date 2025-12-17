import React from 'react';
import { motion } from 'framer-motion';

function ContactPage() {
  // --- CONFIGURATION ---
  const supportEmail = "support@zeoraa.com";
  const businessEmail = "business@zeoraa.com";
  // ⚠️ Updated WhatsApp number
  const phoneNumber = "918800413431"; // Your number with India country code
  const whatsappMessage = "Hello Zeoraa, I have a question.";
  // --- END CONFIGURATION ---

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <motion.div
      className="page-container text-page contact-page-with-bg"
      style={{ padding: '2rem 1rem', maxWidth: '800px', margin: '2rem auto' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background motif layer */}
      <div className="page-bg-motif" />

      <h1 className="page-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        Contact Us
      </h1>
      <p style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.1rem', color: '#555' }}>
        We would love to hear from you! Whether you have a question about our products, an order, or just want to share your feedback, feel free to reach out using the options below.
      </p>

      <div
        className="contact-methods"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginTop: '2rem',
          position: 'relative',
          zIndex: 5,
        }}
      >
        {/* Customer Support Section */}
        <div
          className="contact-card"
          style={{ padding: '1.5rem', border: '1px solid #eee', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <h3><span role="img" aria-label="email">📧</span> Customer Support</h3>
          <p>For questions about orders, products, returns, or general inquiries:</p>
          <p><strong>Email:</strong> <a href={`mailto:${supportEmail}`} style={{ color: '#6200ea', textDecoration: 'none' }}>{supportEmail}</a></p>
          <p><strong>Hours:</strong> Monday - Saturday, 10:00 AM - 7:00 PM (IST)</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '10px 15px',
              marginTop: '10px',
              backgroundColor: '#25D366',
              color: 'white',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              gap: '8px',
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>

        {/* Business Inquiries Section */}
        <div
          className="contact-card"
          style={{ padding: '1.5rem', border: '1px solid #eee', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <h3><span role="img" aria-label="briefcase">💼</span> Business Inquiries</h3>
          <p>For collaborations, partnerships, or wholesale inquiries:</p>
          <p><strong>Email:</strong> <a href={`mailto:${businessEmail}`} style={{ color: '#6200ea', textDecoration: 'none' }}>{businessEmail}</a></p>
        </div>

        {/* Address Section */}
        <div
          className="contact-card"
          style={{ padding: '1.5rem', border: '1px solid #eee', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <h3><span role="img" aria-label="office building">🏢</span> Our Address</h3>
          <p>Zeoraa Jewellery</p>
          <p>Pilani, Rajasthan, India</p>
          <p>(Please note: We are an online-only store at this time.)</p>
        </div>
      </div>
    </motion.div>
  );
}

export default ContactPage;
