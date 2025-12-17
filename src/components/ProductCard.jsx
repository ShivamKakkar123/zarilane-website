import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../pages/CartContext.jsx'; 

const cardVariants = { 
  hidden: { opacity: 0, y: 20 }, 
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } } 
};

function ProductCard({ product, wishlist, toggleWishlist, setQuickViewProduct }) {
  // === STATE FOR VIDEO HOVER ===
  const [isHovering, setIsHovering] = useState(false);

  const { cart, addToCart, updateQuantity } = useCart();
  const cartItem = cart.find(item => item.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  const handleButtonClick = (e, callback) => { 
    e.preventDefault(); 
    e.stopPropagation();
    callback(); 
  };

  const isSale = product.originalPrice && product.originalPrice > product.price;
  const isOutOfStock = product.stock_quantity === 0;
  const badgeClass = product.badge ? product.badge.toLowerCase().replace(/\s/g, '-') : '';
  const discountPercent = isSale 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : null;

  const primaryImage = product.image;
  // const videoSource = product.product_video; // We will ignore your Supabase URL for this test

  return (
    <motion.div variants={cardVariants} className="product-card-wrapper">
      <Link to={`/product/${product.id}`} className={`product-link ${isOutOfStock ? 'out-of-stock' : ''}`}>
        <motion.div
          className="card"
          whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* --- Wishlist Button --- */}
          <button 
            className={`wishlist-button ${wishlist.has(product.id) ? 'active' : ''}`} 
            onClick={(e) => toggleWishlist(e, product)}
            aria-label="Add to wishlist"
          >
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.62 20.81C12.28 20.93 11.72 20.93 11.38 20.81C8.48 19.82 2 15.69 2 8.68998C2 5.59998 4.49 3.09998 7.56 3.09998C9.38 3.09998 10.99 3.97998 12 5.33998C13.01 3.97998 14.63 3.09998 16.44 3.09998C19.51 3.09998 22 5.59998 22 8.68998C22 15.69 15.52 19.82 12.62 20.81Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          
          {/* --- Image/Video Container --- */}
          <div className="card-image-container">
            {/* Badges/Stock Status */}
            {isOutOfStock ? (
              <span className="product-badge out-of-stock">Out of Stock</span>
            ) : (
              product.badge && (
                <span className={`product-badge ${badgeClass}`}>
                  {product.badge}
                </span>
              )
            )}
            
            {/* === TEST CODE: RENDER VIDEO ON HOVER USING A KNOWN GOOD URL === */}
            {isHovering ? (
              <video
                key="test-video-key" // A unique key for React
                src="https://www.w3schools.com/html/mov_bbb.mp4" // *** HARDCODED TEST VIDEO ***
                autoPlay
                loop
                muted
                playsInline
                className="product-image product-video" 
              />
            ) : (
              <img 
                src={primaryImage} 
                alt={product.name} 
                className="product-image primary-image" 
              />
            )}
          </div>
          
          {/* --- Card Content --- */}
          <div className="card-content">
            <h3>{product.name}</h3>
            <p className="price-line">
              {isSale && <span className="mrp-cut">₹{product.originalPrice}</span>}
              <span className="current-price">₹{product.price}</span>
              {isSale && <span className="discount-callout">{discountPercent}% OFF</span>}
            </p>
            
            {!isOutOfStock && product.stock_quantity > 0 && product.stock_quantity <= 5 && (
              <span className="stock-warning">Only {product.stock_quantity} left!</span>
            )}
            
            {/* --- Add to Cart / Quantity Toggle --- */}
            {quantityInCart > 0 ? (
              <div className="quantity-selector">
                <button onClick={(e) => handleButtonClick(e, () => updateQuantity(product.id, quantityInCart - 1))}>-</button>
                <span>{quantityInCart}</span>
                <button onClick={(e) => handleButtonClick(e, () => updateQuantity(product.id, quantityInCart + 1))}>+</button>
              </div>
            ) : (
              <button
                className={`add-to-cart-button ${isOutOfStock ? 'disabled' : ''}`}
                onClick={(e) => handleButtonClick(e, () => addToCart(product))}
                disabled={isOutOfStock}
              >
                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>
            )}
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export default ProductCard;