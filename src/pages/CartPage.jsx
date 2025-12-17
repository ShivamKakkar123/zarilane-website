import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../SupabaseClient.js';
import toast from 'react-hot-toast';
import { useCart } from './CartContext.jsx'; // 1. Import the useCart hook

// 2. Remove props: cart, removeFromCart, updateQuantity
function CartPage() {
  const navigate = useNavigate();
  // 3. Get cart data and functions from the context
  const { cart, removeFromCart, updateQuantity } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  // 4. Calculations now use 'cart' from the context
  const cartTotal = cart.reduce((total, product) => total + (product.price * product.quantity), 0);
  const totalItems = cart.reduce((total, product) => total + product.quantity, 0);

  const discountAmount = (cartTotal * discountPercent) / 100;
  const finalTotal = cartTotal - discountAmount;

  const applyCoupon = async () => {
    if (!couponCode) return;
    
    // Trim the code and convert to uppercase before checking
    const codeToCheck = couponCode.trim().toUpperCase(); 
    
    const { data, error } = await supabase
      .from('coupons')
      .select('discount_percent')
      .eq('code', codeToCheck) 
      .single();

    if (error) {
      console.error("Error fetching coupon:", error);
      toast.error("Could not verify coupon code.");
      setDiscountPercent(0); // Reset discount on error
      return;
    }

    if (data) {
      setDiscountPercent(data.discount_percent);
      toast.success(`Coupon "${codeToCheck}" applied!`);
    } else {
      setDiscountPercent(0);
      toast.error("Invalid coupon code.");
    }
  };

  const handleCheckout = () => {
    // Uses 'cart' from context
    if (cart.length === 0) {
        toast.error("Your cart is empty.");
        return;
    }
    navigate('/checkout', { 
      state: { 
        cart, 
        cartTotal: finalTotal,
        subtotal: cartTotal,
        discountAmount: discountAmount,
        couponCode: discountPercent > 0 ? couponCode.trim().toUpperCase() : null // Pass cleaned code
      } 
    });
  };

  return (
    <div className="page-container cart-page">
      <h1 className="page-title">My Cart</h1>
      {/* Uses 'cart' from context */}
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/" className="action-button">Continue Shopping</Link>
        </div>
      ) : (
        <motion.div 
          className="cart-layout"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="cart-items">
            {/* Uses 'cart', 'updateQuantity', 'removeFromCart' from context */}
            {cart.map(product => (
              <motion.div 
                key={product.id} 
                className="cart-item"
                layout
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
              >
                <img src={product.image} alt={product.name} className="cart-item-image"/>
                <div className="cart-item-details">
                  <h3>{product.name}</h3>
                  <p>₹ {product.price}</p>
                  <div className="quantity-selector">
                    <button onClick={() => updateQuantity(product.id, product.quantity - 1)}>-</button>
                    <span>{product.quantity}</span>
                    <button onClick={() => updateQuantity(product.id, product.quantity + 1)}>+</button>
                  </div>
                </div>
                <button className="remove-button" onClick={() => removeFromCart(product.id)}>Remove</button>
              </motion.div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-line">
              <span>Subtotal ({totalItems} items)</span>
              <span>₹ {cartTotal.toFixed(2)}</span>
            </div>

            <div className="pincode-checker-cart">
              <h4>Discount Code</h4>
              <div className="pincode-input-group">
                <input 
                  type="text"
                  className="pincode-input"
                  placeholder="Enter coupon"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button onClick={applyCoupon}>Apply</button>
              </div>
            </div>

            {discountPercent > 0 && (
              <div className="summary-line discount-line">
                <span>Discount ({discountPercent}%)</span>
                <span>- ₹ {discountAmount.toFixed(2)}</span>
              </div>
            )}
            
            <div className="summary-line total-line">
              <span>Total</span>
              <span>₹ {finalTotal.toFixed(2)}</span>
            </div>

            <button onClick={handleCheckout} className="checkout-button">
              Proceed to Checkout
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default CartPage;