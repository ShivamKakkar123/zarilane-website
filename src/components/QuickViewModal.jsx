import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import './QuickViewModal.css';
import { useCart } from '../pages/CartContext.jsx'; // 1. Import useCart hook

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100 } },
  exit: { opacity: 0, y: 50, scale: 0.9 },
};

// 2. Remove addToCart, cart, updateQuantity from props
function QuickViewModal({ product, onClose }) {
  const { cart, addToCart, updateQuantity } = useCart(); // 3. Get data/functions from context

  if (!product) return null;

  // 4. Calculations now use 'cart' from context
  const cartItem = cart.find(item => item.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;
  const isOutOfStock = product.stock_quantity === 0;

  const handleModalClick = (e) => e.stopPropagation();

  return (
    <motion.div
      className="modal-overlay"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        variants={modalVariants}
        onClick={handleModalClick}
      >
        <button className="modal-close-button" onClick={onClose}>&times;</button>
        <div className="modal-layout">
          <div className="modal-image-container">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="modal-info-container">
            <h1 className="modal-title">{product.name}</h1>
            <p className="modal-price">₹ {product.price}</p>
            
            {/* Optional StarRating */}
            {/* <StarRating rating={product.averageRating || 0} isInteractive={false} /> */}
            
            <p className="modal-description">
              {/* Ensure description exists before substring */}
              {product.description ? `${product.description.substring(0, 150)}...` : 'No description available.'}
            </p>

            {!isOutOfStock && product.stock_quantity <= 5 && (
              <span className="stock-warning">Only {product.stock_quantity} left!</span>
            )}
            
            {/* 5. Buttons now use updateQuantity and addToCart from context */}
            {quantityInCart > 0 ? (
              <div className="quantity-selector modal-quantity">
                <button onClick={() => updateQuantity(product.id, quantityInCart - 1)}>-</button>
                <span>{quantityInCart}</span>
                <button onClick={() => updateQuantity(product.id, quantityInCart + 1)}>+</button>
              </div>
            ) : (
              <button
                className={`add-to-cart-button modal-add ${isOutOfStock ? 'disabled' : ''}`}
                onClick={() => addToCart(product)}
                disabled={isOutOfStock}
              >
                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>
            )}

            <Link to={`/product/${product.id}`} className="modal-view-full" onClick={onClose}>
              View Full Details
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default QuickViewModal;