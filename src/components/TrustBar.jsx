import React from 'react';
import { motion } from 'framer-motion';

const TrustBar = () => (
    <motion.div
        className="trust-bar"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
            background: '#fff',
            borderBottom: '1px solid #efeae0',
            padding: '10px 0',
            textAlign: 'center',
            fontSize: '0.9rem',
            color: '#777',
            fontFamily: 'sans-serif',
        }}
    >
        <span style={{ margin: '0 20px', display: 'inline-block' }}>
            🔒 Secure Checkout
        </span>
        <span style={{ margin: '0 20px', display: 'inline-block' }}>
            🚚 Free Shipping on All Orders
        </span>
        <span style={{ margin: '0 20px', display: 'inline-block' }}>
            💎 Certified Quality & Handmade
        </span>
    </motion.div>
);

export default TrustBar;