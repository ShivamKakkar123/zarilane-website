import React, { useState, useEffect } from 'react';
import { supabase } from '../SupabaseClient.js';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from './CartContext.jsx';

function WishlistPage({ session }) {
  const { products, addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(!session || !products || products.length === 0);

    if (!session) {
      setWishlistItems([]);
      return;
    }

    if (!products || products.length === 0) {
      return;
    }

    const fetchWishlist = async () => {
      const { data, error } = await supabase
        .from('wishlist')
        .select('product_id')
        .eq('user_id', session.user.id);

      if (error) {
        console.error('Error fetching wishlist:', error);
        setWishlistItems([]);
      } else {
        const likedProductIds = new Set(data.map(item => item.product_id));
        const likedProducts = products.filter(p => likedProductIds.has(p.id));
        setWishlistItems(likedProducts);
      }
      setLoading(false);
    };

    fetchWishlist();
  }, [session, products]);

  if (loading) {
    return (
      <div className="page-container">
        <p>Loading your wishlist...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="page-container text-page wishlist-page-with-bg">
        <div className="page-bg-motif" />
        <h1 className="page-title">My Wishlist</h1>
        <p>Please <Link to="/auth" className="inline-link">log in</Link> to see your wishlist.</p>
        <Link to="/" className="action-button" style={{ marginTop: '20px' }}>Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="page-container wishlist-page wishlist-page-with-bg">
      <div className="page-bg-motif" />
      <h1 className="page-title">My Wishlist</h1>
      {wishlistItems.length > 0 ? (
        <motion.div
          className="products"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {wishlistItems.map(product => (
            <motion.div
              key={product.id}
              className="card"
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.08)" }}
            >
              <Link to={`/product/${product.id}`} className="product-link">
                <div className="card-image-container">
                  <img src={product.image} alt={product.name} className="product-image" />
                </div>
              </Link>
              <div className="card-content">
                <h3>{product.name}</h3>
                <p>₹{product.price}</p>
                <button onClick={() => addToCart(product)}>Move to Cart</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="empty-cart">
          <p>You haven't added any items to your wishlist yet.</p>
          <Link to="/" className="action-button">Start Exploring</Link>
        </div>
      )}
    </div>
  );
}

export default WishlistPage;
