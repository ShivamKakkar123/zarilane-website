import React from 'react';
import { motion } from 'framer-motion';

function ReturnsPage() {
  return (
    <motion.div
      className="page-container text-page returns-page-with-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ padding: '2rem 1rem', maxWidth: '800px', margin: '2rem auto' }}
    >
      {/* Background motif layer */}
      <div className="page-bg-motif" />

      <h1 className="page-title">Returns & Exchanges</h1>
      <p>
        At Zeoraa, your satisfaction is our priority. We have a simple and straightforward return policy.
      </p>

      <h3>7-Day Return Policy</h3>
      <p>
        You may request a return or exchange for your product within 7 days of the delivery date. To be eligible for a return, your item must be in the same condition that you received it: unworn, unused, with all original tags, and in its original packaging.
      </p>
      <p>
        <strong>Please Note:</strong> For hygiene reasons, earrings and nose pins are not eligible for return or exchange.
      </p>

      <h3>How to Initiate a Return</h3>
      <p>
        To start a return, please email us at <strong>support@zeoraa.com</strong> with your Order ID and a photo of the product you wish to return. Our team will guide you through the process.
      </p>

      <h3>Damaged or Incorrect Items</h3>
      <p>
        We take great care in packaging our products. However, if you receive a damaged or incorrect item, please contact us within 48 hours of delivery with a photo of the product. We will arrange for a replacement or a full refund at no cost to you.
      </p>

      <h3>Refunds</h3>
      <p>
        Once your return is received and inspected, we will notify you of the approval or rejection of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your original method of payment within 5-7 business days.
      </p>
    </motion.div>
  );
}

export default ReturnsPage;
