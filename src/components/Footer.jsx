import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3>Shop</h3>
          <ul>
            <li><Link to="/">All Jewellery</Link></li>
            <li><Link to="/wishlist">My Wishlist</Link></li>
          </ul>
        </div>
        
        {/* 🛑 UPDATED COLUMN 🛑 */}
        <div className="footer-column">
          <h3>Our Story</h3>
          <ul>
            {/* New Brand Pages */}
             <li><Link to="/founder">Meet the Founder</Link></li>
            <li><Link to="/my-story">My Story</Link></li>
            <li><Link to="/my-vision">My Vision</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        {/* 🛑 END OF UPDATE 🛑 */}

        <div className="footer-column">
          <h3>Customer Service</h3>
          <ul>
            <li><Link to="/shipping-policy">Shipping Policy</Link></li>
            <li><Link to="/returns-and-exchanges">Returns & Exchanges</Link></li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Pinterest">PI</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Zeoraa. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
export default Footer;