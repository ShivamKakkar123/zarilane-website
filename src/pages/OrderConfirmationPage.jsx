// src/pages/OrderConfirmationPage.jsx
import React from 'react';
import { useLocation, Link } from 'react-router-dom';

function OrderConfirmationPage() {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="page-container text-page">
      <h1 className="page-title">Thank You for Your Order!</h1>
      <p>Your order has been placed successfully.</p>
      {orderId && <p>Your Order ID is: <strong>{orderId}</strong></p>}
      <p>We've sent a confirmation to your email. You can view your order history in your account.</p>
      <Link to="/" className="action-button">Continue Shopping</Link>
    </div>
  );
}
export default OrderConfirmationPage;