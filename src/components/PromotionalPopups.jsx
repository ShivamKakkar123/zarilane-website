// src/components/PromotionalPopup.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom'; // If linking to a product

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { y: "-50vh", opacity: 0, scale: 0.8 },
  visible: { y: "0", opacity: 1, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } },
  exit: { y: "50vh", opacity: 0, scale: 0.8, transition: { duration: 0.2, ease: 'easeIn' } },
};

function PromotionalPopup({ isOpen, onClose, title, message, productLink, buttonText }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop" // Style this for a dark overlay
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose} // Close when clicking backdrop
          style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(0,0,0,0.5)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', zIndex: 1000
          }}
        >
          <motion.div
            className="modal-content" // Style this for the popup box
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            style={{
              background: 'white', padding: '30px', borderRadius: '10px',
              maxWidth: '500px', width: '90%', textAlign: 'center',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)', position: 'relative'
            }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              style={{
                position: 'absolute', top: '10px', right: '10px', background: 'none',
                border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#888'
              }}
              aria-label="Close popup"
            >
              &times; {/* Simple X icon */}
            </button>

            <h2>{title}</h2>
            <p>{message}</p>

            {/* Optional Link/Button */}
            {productLink && buttonText && (
              <Link to={productLink} onClick={onClose} className="popup-button" /* Style this button */ >
                {buttonText}
              </Link>
            )}
            {!productLink && buttonText && (
               <button onClick={onClose} className="popup-button">
                 {buttonText}
               </button>
            )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PromotionalPopup;