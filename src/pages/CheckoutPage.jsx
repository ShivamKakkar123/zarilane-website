import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../SupabaseClient.js';
import toast from 'react-hot-toast';
import { useCart } from './CartContext.jsx'; 
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

// --- 1. PUBLISHABLE KEY ---
const PUBLISHABLE_KEY = "pk_test_51SKByGLdvGCyzgoywF6OfnyHJrTN0Cdf5oBsbwOHVm2CZUOZI4CzPLuanzbp1Dg7VPssZ7GoUOylTI3oYtQNFQXc00eCQb5V1Q"; 
const stripePromise = loadStripe(PUBLISHABLE_KEY);

// --- 2. Stripe Checkout Form Component ---
const StripeCheckoutForm = ({ session, shippingAddress, finalTotal, discountAmount, couponCode, isPlacingOrder, setIsPlacingOrder }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();

  // This is your database saving function.
  const saveOrderToDB = async (paymentIntent) => {
    if (!session) return null;
    try {
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: session.user.id,
          total_amount: finalTotal,
          shipping_address: shippingAddress,
          status: 'Pending',
          payment_id: paymentIntent.id, 
          coupon_used: discountAmount > 0 ? couponCode : null,
          discount_amount: discountAmount
        })
        .select()
        .single();
      
      if (orderError) throw orderError;

      const orderItems = cart.map(item => ({
        order_id: orderData.id, product_id: item.id, quantity: item.quantity, price: item.price
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw itemsError;
      return orderData;

    } catch (error) {
      console.error('Error saving order to DB:', error);
      toast.error('There was an issue saving your order.'); 
      return null;
    }
  };

  // The new Stripe payment logic
  const handlePayment = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    if (!session) {
      toast.error("Please log in to place an order.");
      navigate('/auth');
      return;
    }
    
    if (Object.values(shippingAddress).some(field => field === '')) {
      toast.error('Please fill out all shipping details.');
      return;
    }

    setIsPlacingOrder(true);

    // 1. Create a Payment Intent on your server
    let clientSecret;
    try {
      const { data, error } = await supabase.functions.invoke('create-stripe-payment-intent', {
        body: { amount: Math.round(finalTotal * 100) }, // Amount in paisa
      });
      if (error) throw error;
      clientSecret = data.clientSecret;
    } catch (error) {
      console.error('Error creating payment intent:', error);
      toast.error('Could not initiate payment. Please try again.');
      setIsPlacingOrder(false);
      return;
    }

    // 2. Confirm the payment on the client
    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
        billing_details: {
          name: shippingAddress.name,
          email: shippingAddress.email,
          phone: shippingAddress.phone,
          address: {
            line1: shippingAddress.address,
            city: shippingAddress.city,
            state: shippingAddress.state,
            postal_code: shippingAddress.pincode,
            country: 'IN', 
          }
        },
      },
    });

    if (stripeError) {
      toast.error(stripeError.message || "An unknown payment error occurred.");
      setIsPlacingOrder(false);
      return;
    }

    // 3. Payment succeeded! Save to database
    if (paymentIntent.status === "succeeded") {
      toast.success("Payment Successful! Placing order...");
      const newOrder = await saveOrderToDB(paymentIntent);

      if (newOrder) {
        clearCart();
        navigate('/order-confirmation', { state: { orderId: newOrder.id } });
      } else {
        setIsPlacingOrder(false);
      }
    }
  };
  
  // Stripe CardElement styling
  const cardElementOptions = {
    hidePostalCode: true,
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <form onSubmit={handlePayment}>
      {/* The H3 below gets styled by the new CSS */}
      <h3>Payment Details</h3>
      
      {/* CardElement is styled by the parent container in the new CSS */}
      <CardElement options={cardElementOptions} />
      
      <button 
        type="submit" 
        // 👇 CLASS ADDED/RETAINED for premium button styling
        className="checkout-button" 
        disabled={isPlacingOrder || !stripe || cart.length === 0} 
        style={{marginTop: '20px'}}
      >
        {isPlacingOrder ? 'Processing...' : `Pay ₹ ${finalTotal.toFixed(2)}`}
      </button>
    </form>
  )
}

// --- 3. This is the main CheckoutPage component ---
function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation(); 
  const { cart } = useCart(); 

  const [shippingAddress, setShippingAddress] = useState({
    name: '', email: '', phone: '', address: '', city: '', pincode: '', state: ''
  });
  const [session, setSession] = useState(null);
  const [couponCode, setCouponCode] = useState(location.state?.couponCode || '');
  const [discountPercent, setDiscountPercent] = useState(0);
  // --- CHANGE 3: Add the isPlacingOrder state to the parent component ---
  const [isPlacingOrder, setIsPlacingOrder] = useState(false); // <-- ADDED

  // Totals calculations
  const subtotal = useMemo(() => {
    return cart.reduce((total, product) => total + (product.price * product.quantity), 0);
  }, [cart]);

  useEffect(() => {
    const applyInitialCoupon = async () => {
        if (couponCode) {
          const { data } = await supabase 
            .from('coupons')
            .select('discount_percent')
            .eq('code', couponCode.toUpperCase())
            .single();
          if (data) setDiscountPercent(data.discount_percent);
        }
    };
    applyInitialCoupon();
  }, [couponCode]);

  const discountAmount = useMemo(() => (subtotal * discountPercent) / 100, [subtotal, discountPercent]);
  const finalTotal = useMemo(() => subtotal - discountAmount, [subtotal, discountAmount]);

  // Fetch session and fill email
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        setShippingAddress(prev => ({ ...prev, email: session.user.email }));
      }
    });
  }, []);
  
  // Handle shipping form changes
  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress(prev => ({ ...prev, [name]: value }));
  };
  
  // Redirect if cart is empty
  useEffect(() => {
    // --- CHANGE 4: Add !isPlacingOrder to the condition and dependency array ---
    if (cart.length === 0 && location.state && !isPlacingOrder) { // <-- CHANGED
        toast.error("Your cart is empty.", { id: 'cartEmpty' });
        navigate('/cart');
    }
  }, [cart, navigate, location.state, isPlacingOrder]); // <-- CHANGED

  // Redirect if page is refreshed
  useEffect(() => {
      if (!location.state) {
          navigate('/cart');
      }
  }, [location.state, navigate]);

  if (!location.state || cart.length === 0) {
      return null;
  }

  return (
    <motion.div 
      className="page-container checkout-page" // 👇 CLASS ADDED/RETAINED for page background
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
    >
      <h1 className="page-title">Checkout</h1> {/* 👇 CLASS ADDED/RETAINED for elegant title */}
      
      {/* 👇 CLASS ADDED/RETAINED for two-column layout */}
      <div className="checkout-layout"> 
        
        {/* 👇 CLASS ADDED/RETAINED for white card/shadow on left */}
        <div className="shipping-form">
          <h2>Shipping Address</h2>
          <input type="text" name="name" placeholder="Full Name" onChange={handleAddressChange} required value={shippingAddress.name} />
          <input type="email" name="email" placeholder="Email" value={shippingAddress.email} onChange={handleAddressChange} required disabled={!!session} />
          <input type="tel" name="phone" placeholder="Phone Number" onChange={handleAddressChange} required value={shippingAddress.phone} />
          <input type="text" name="address" placeholder="Address (House No, Street, etc.)" onChange={handleAddressChange} required value={shippingAddress.address} />
          <input type="text" name="city" placeholder="City" onChange={handleAddressChange} required value={shippingAddress.city} />
          
          {/* 👇 CLASS ADDED/RETAINED for side-by-side inputs */}
          <div className="form-row"> 
            <input type="text" name="state" placeholder="State" onChange={handleAddressChange} required value={shippingAddress.state} />
            <input type="tel" name="pincode" placeholder="Pincode" onChange={handleAddressChange} required pattern="[0-9]{6}" maxLength="6" title="Please enter a 6-digit pincode" value={shippingAddress.pincode} />
          </div>

          {/* This wraps the Stripe form and passes all the data to it */}
          <Elements stripe={stripePromise}>
            <StripeCheckoutForm 
              session={session}
              shippingAddress={shippingAddress}
              finalTotal={finalTotal}
              discountAmount={discountAmount}
              couponCode={couponCode}
              // --- CHANGE 5: Pass the state and setter down as props ---
              isPlacingOrder={isPlacingOrder} // <-- ADDED
              setIsPlacingOrder={setIsPlacingOrder} // <-- ADDED
            />
          </Elements>
        </div>
        
        {/* 👇 CLASS ADDED/RETAINED for white card/shadow on right */}
        <div className="order-summary-checkout">
          <h3>Your Order</h3>
          {/* 👇 CLASS ADDED/RETAINED for the list container */}
          <div className="summary-items"> 
            {cart.map(item => (
              <div className="summary-item" key={item.id}> {/* 👇 CLASS ADDED/RETAINED for list item style */}
                <span>{item.name} x {item.quantity}</span> 
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          {/* 👇 CLASS ADDED/RETAINED for line style */}
          <div className="summary-line">
            <span>Subtotal</span>
            <span>₹ {subtotal.toFixed(2)}</span>
          </div>
          
          {discountAmount > 0 && (
            <div className="summary-line discount-line"> {/* 👇 CLASS ADDED/RETAINED for discount style */}
              <span>Discount ({couponCode})</span> 
              <span>- ₹ {discountAmount.toFixed(2)}</span>
            </div>
          )}
          
          <div className="summary-line total-line"> {/* 👇 CLASS ADDED/RETAINED for total style */}
            <span>Total</span> 
            <span>₹ {finalTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default CheckoutPage;