import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function ShippingPolicyPage() {
  return (
    <motion.div
      className="page-container text-page shipping-policy-with-bg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background motif layer */}
      <div className="page-bg-motif" />

      <h1 className="page-title">Shipping Policy</h1>

      <section> 
        <h2>Order Processing</h2>
        <p>
          All orders are processed and dispatched from our studio in Pilani, Rajasthan, within 1-2 business days (excluding weekends and holidays). You will receive a shipment confirmation email with a tracking number as soon as your order has been shipped.
        </p>
      </section>

      <hr />

      <section>
        <h2>Shipping Timelines</h2>
        <p>
          We are committed to delivering your beautiful jewellery as quickly as possible. Our standard shipping timelines are as follows:
        </p>
        <ul>
          <li><strong>Metro Cities:</strong> 3-5 business days</li>
          <li><strong>Other Cities across India:</strong> 5-7 business days</li>
        </ul>
        <p>
          Please note that these are estimated delivery times. Delays may occur due to unforeseen circumstances such as public holidays, weather conditions, or courier service issues.
        </p>
      </section>

      <hr />

      <section>
        <h2>Shipping Costs</h2>
        <p>
          We are delighted to offer Free Shipping on all prepaid orders across India. For Cash on Delivery (COD) orders, a nominal handling fee may be applicable and will be displayed at checkout.
        </p>
      </section>

      <hr />

      <section>
        <h2>Our Delivery Partners 🚚</h2>
        <p>
          We partner with reliable courier services to ensure your orders reach you safely and promptly.
          Our partners may include Porter, Delhivery, Blue Dart, and other trusted local or national carriers, depending on your location and the shipping speed selected.
        </p>
        <p>
          For selected locations, we may utilize services like Porter to offer faster delivery options, including same-day or next-day delivery where available.
        </p>
      </section>

      <hr />

      <section>
        <h2>Order Tracking</h2>
        <p>
          Once your order is shipped, you will receive an email and/or SMS with your tracking details and a link to the courier's website. You can use this to track your package's journey to your doorstep. Please allow up to 24-48 hours for the tracking information to become active.
        </p>
        <p>
          If you have any issues with tracking or haven't received your tracking details after 2 business days of placing your order, please feel free to <Link to="/contact" style={{ color: '#6200ea' }}>contact us</Link> for assistance.
        </p>
      </section>

      {/* Add more sections if needed */}
    </motion.div>
  );
}

export default ShippingPolicyPage;
