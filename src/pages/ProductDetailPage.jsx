import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../SupabaseClient.js';
import StarRating from '../components/StarRating.jsx';
import ReactImageMagnify from 'react-image-magnify';
import { useCart } from './CartContext.jsx';
import ProductChatbot from '../components/ProductChatbot.jsx';
import PromotionalPopup from '../components/PromotionalPopups.jsx';

function ProductDetailPage({ session }) {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState(null); // For main displayed image
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(0);
  const [newReviewText, setNewReviewText] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [showHelpPopup, setShowHelpPopup] = useState(false);

  useEffect(() => {
    const getProductAndRelated = async () => {
      setLoading(true);
      setProduct(null);
      setShowHelpPopup(false);
      setRelatedProducts([]);
      setMainImage(null);

      try {
        const { data: productData, error: productError } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single();

        if (productError) throw productError;

        setProduct(productData);
        // Set mainImage to first image in array or fallback to product.image
        setMainImage(
          productData.images && productData.images.length > 0
            ? productData.images[0]
            : productData.image || null
        );

        if (productData) {
          const viewedIds = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
          const filteredIds = viewedIds.filter(itemId => itemId !== parseInt(productData.id));
          const newViewedIds = [parseInt(productData.id), ...filteredIds];
          const limitedIds = newViewedIds.slice(0, 5);
          localStorage.setItem('recentlyViewed', JSON.stringify(limitedIds));
        }

        if (productData && productData.tags && productData.tags.length > 0) {
          const category = productData.tags[0];
          const { data: relatedData, error: relatedError } = await supabase
            .from('products')
            .select('*')
            .contains('tags', [category])
            .neq('id', id)
            .limit(4);
          if (relatedError) {
            console.error('Error fetching related products', relatedError);
          } else setRelatedProducts(relatedData || []);
        }
      } catch (error) {
        console.error('Error fetching product', error);
        setProduct(null);
      }
      setLoading(false);
    };

    const getReviews = async () => {
      try {
        const { data, error } = await supabase
          .from('reviews')
          .select('*')
          .eq('product_id', id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setReviews(data || []);
      } catch (error) {
        console.error('Error fetching reviews', error);
      }
    };

    if (id) {
      getProductAndRelated();
      getReviews();
    }
  }, [id]);

  useEffect(() => {
    if (!product || loading || showHelpPopup) return;

    const popupKey = `promoPopupShown_productHelp_${id}`;
    const popupShown = sessionStorage.getItem(popupKey);

    let timerId = null;
    if (!popupShown) {
      timerId = setTimeout(() => {
        if (product && product.id === parseInt(id)) {
          setShowHelpPopup(true);
          sessionStorage.setItem(popupKey, 'true');
        }
      }, 30000);
    }
    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [id, product, loading, showHelpPopup]);

  const handleCloseHelpPopup = () => {
    setShowHelpPopup(false);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!session) {
      toast.error('Please log in to submit a review.');
      return;
    }
    if (newRating === 0 || !newReviewText.trim()) {
      toast.error('Please provide both a star rating and a review text.');
      return;
    }
    const userName = session.user.email?.split('@')[0] || 'Anonymous';
    const reviewToast = toast.loading('Submitting review...');
    try {
      const { data, error } = await supabase
        .from('reviews')
        .insert({
          product_id: id,
          user_id: session.user.id,
          rating: newRating,
          review_text: newReviewText,
          user_name: userName,
        })
        .select()
        .single();
      if (error) throw error;
      setReviews([data, ...reviews]);
      setNewRating(0);
      setNewReviewText('');
      toast.success('Thank you for your review!', { id: reviewToast });
    } catch (error) {
      toast.error(`Review submission failed: ${error.message}`, { id: reviewToast });
      console.error('Review submit error:', error);
    }
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1)
      : 0;

  if (loading) return <div className="product-detail-page"><p>Loading product...</p></div>;
  if (!product)
    return (
      <div className="product-detail-page">
        <h2>Product not found</h2>
        <Link to="/" className="continue-shopping-button">
          &larr; Back to all products
        </Link>
      </div>
    );

  const isOutOfStock = product.stock_quantity === 0;

  return (
    <motion.div className="product-detail-page product-detail-with-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="page-bg-motif" />
      <div className="product-detail-layout">
        <div className="product-detail-image-container">
          {mainImage ? (
            <ReactImageMagnify
              smallImage={{ alt: product.name, isFluidWidth: true, src: mainImage }}
              largeImage={{ src: mainImage, width: 1200, height: 1200 }}
              enlargedImageContainerStyle={{
                zIndex: '9999',
                border: '1px solid #e0e0e0',
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                borderRadius: '8px',
                background: '#fff',
              }}
            />
          ) : (
            <div className="placeholder-image">No Image Available</div>
          )}
          {/* Thumbnails */}
          <div className="thumbnail-container" style={{ marginTop: '12px', display: 'flex', gap: '10px' }}>
            {(product.images || []).map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.name} ${index + 1}`}
                style={{
                  cursor: 'pointer',
                  border: img === mainImage ? '2px solid var(--color-primary)' : '1px solid #ccc',
                  borderRadius: '4px',
                  width: '60px',
                  height: '60px',
                  objectFit: 'cover',
                }}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        <div className="product-detail-info">
          <h1 className="product-detail-title">{product.name}</h1>
          {reviews.length > 0 && (
            <div className="product-rating-summary">
              <StarRating rating={averageRating} isInteractive={false} />
              <span>
                {averageRating} ({reviews.length} reviews)
              </span>
            </div>
          )}

          {product.originalPrice && product.originalPrice > product.price && (
            <p className="product-detail-price">
              <span className="mrp-cut detail-page">₹ {product.originalPrice}</span>
              <span className="current-price detail-page">₹ {product.price}</span>
              <span className="discount-callout detail-page">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </span>
            </p>
          )}
          {(!product.originalPrice || product.originalPrice <= product.price) && (
            <p className="product-detail-price current-price detail-page">₹ {product.price}</p>
          )}

          <p className="product-detail-description">{product.description}</p>

          {isOutOfStock && <span className="stock-warning out-of-stock-page">Out of Stock</span>}
          {!isOutOfStock && product.stock_quantity > 0 && product.stock_quantity <= 5 && (
            <span className="stock-warning">Only {product.stock_quantity} left in stock!</span>
          )}

          <button className="add-to-cart-detail" onClick={() => addToCart(product)} disabled={isOutOfStock}>
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Customer Reviews</h2>
        {session ? (
          <form onSubmit={handleReviewSubmit} className="review-form">
            <h3>Write a Review</h3>
            <StarRating rating={newRating} setRating={setNewRating} />
            <textarea placeholder="Share your thoughts..." value={newReviewText} onChange={(e) => setNewReviewText(e.target.value)} required />
            <button type="submit">Submit Review</button>
          </form>
        ) : (
          <p>
            You must be <Link to="/auth">logged in</Link> to write a review.
          </p>
        )}
        <div className="reviews-list">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <strong>{review.user_name || 'User'}</strong>
                  <StarRating rating={review.rating} isInteractive={false} />
                </div>
                <p>{review.review_text}</p>
                <span style={{ fontSize: '0.8em', color: '#888' }}>{new Date(review.created_at).toLocaleDateString()}</span>
              </div>
            ))
          ) : (
            <p>Be the first to review this product!</p>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products-section">
          <h2>You Might Also Like</h2>
          <div className="products">
            {relatedProducts.map((related) => (
              <Link to={`/product/${related.id}`} key={related.id} className="product-link">
                <motion.div className="card" whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} transition={{ duration: 0.3, ease: 'easeOut' }}>
                  <div className="card-image-container">
                    <img src={related.image} alt={related.name} className="product-image" />
                  </div>
                  <div className="card-content">
                    <h3>{related.name}</h3>
                    {related.originalPrice && related.originalPrice > related.price ? (
                      <p className="price-line">
                        <span className="mrp-cut">₹{related.originalPrice}</span>
                        <span className="current-price">₹{related.price}</span>
                      </p>
                    ) : (
                      <p className="price-line current-price">₹{related.price}</p>
                    )}
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {product && <ProductChatbot product={product} />}

      {product && (
        <PromotionalPopup
          isOpen={showHelpPopup}
          onClose={handleCloseHelpPopup}
          title={`Need Help with ${product.name}?`}
          message="Our team is here to answer any questions you have about this item. Would you like to chat?"
          productLink="/contact"
          buttonText="Ask a Question"
        />
      )}
    </motion.div>
  );
}

export default ProductDetailPage;
