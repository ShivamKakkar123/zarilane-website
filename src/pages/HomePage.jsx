import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../SupabaseClient.js';
import toast from 'react-hot-toast';
import QuickViewModal from '../components/QuickViewModal.jsx';
import { useCart } from './CartContext.jsx';
import VideoHeroSection from '../components/VideoHeroSection.jsx';

const gridContainerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const gridItemVariants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const fadeInVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const TrustItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const SkeletonCard = () => (
  <div className="card skeleton">
    <div className="skeleton-image" />
    <div className="card-content">
      <div className="skeleton-line title" />
      <div className="skeleton-line price" />
      <div className="skeleton-button" />
    </div>
  </div>
);

const ProductCard = ({ product, wishlist, toggleWishlist, setQuickViewProduct }) => {
  const { cart, addToCart, updateQuantity } = useCart();
  const cartItem = cart.find((item) => item.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  const handleButtonClick = (e, callback) => { e.preventDefault(); e.stopPropagation(); callback(); };

  const isSale = product.originalPrice && product.originalPrice > product.price;
  const badgeClass = product.badge
    ? product.badge.toLowerCase().replace(/\s/g, '-')
    : '';
  const isOutOfStock = product.stock_quantity === 0;
  const discountPercent = isSale
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div variants={gridItemVariants}>
      <Link to={`/product/${product.id}`} className={`product-link ${isOutOfStock ? 'out-of-stock' : ''}`}>
        <motion.div
          className="card"
          whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(190,158,102,0.18)' }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{
            borderRadius: 20,
            boxShadow: '0 2px 12px rgba(152,129,69,0.1)',
          }}
        >
          <button
            className={`wishlist-button ${wishlist.has(product.id) ? 'active' : ''}`}
            onClick={(e) => toggleWishlist(e, product)}
            aria-label="Add to wishlist"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12.62 20.81C12.28 20.93 11.72 20.93 11.38 20.81C8.48 19.82 2 15.69 2 8.68998C2 5.59998 4.49 3.09998 7.56 3.09998C9.38 3.09998 10.99 3.97998 12 5.33998C13.01 3.97998 14.63 3.09998 16.44 3.09998C19.51 3.09998 22 5.59998 22 8.68998C22 15.69 15.52 19.82 12.62 20.81Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="card-image-container">
            {isOutOfStock ? (
              <span className="product-badge out-of-stock">Out of Stock</span>
            ) : product.badge ? (
              <span className={`product-badge ${badgeClass}`}>
                {product.badge}
              </span>
            ) : null}
            <img src={product.image} alt={product.name} className="product-image" />
{/*             {!isOutOfStock && (
              <button
                className="quick-view-button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setQuickViewProduct(product);
                }}
              >
                Quick View
              </button>
            )} */}
          </div>
          <div className="card-content">
            <h3 style={{ fontFamily: 'serif', fontSize: '1.18rem' }}>{product.name}</h3>
            <p className="price-line">
              {isSale && <span className="mrp-cut">₹{product.originalPrice}</span>}
              <span className="current-price">₹{product.price}</span>
              {isSale && (
                <span className="discount-callout">{discountPercent}% OFF</span>
              )}
            </p>
            {!isOutOfStock &&
              product.stock_quantity > 0 &&
              product.stock_quantity <= 5 && (
                <span className="stock-warning">
                  Only {product.stock_quantity} left!
                </span>
              )}
            {quantityInCart > 0 ? (
              <div className="quantity-selector">
                <button
                  onClick={(e) =>
                    handleButtonClick(e, () =>
                      updateQuantity(product.id, quantityInCart - 1)
                    )
                  }
                >
                  -
                </button>
                <span>{quantityInCart}</span>
                <button
                  onClick={(e) =>
                    handleButtonClick(e, () =>
                      updateQuantity(product.id, quantityInCart + 1)
                    )
                  }
                >
                  +
                </button>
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
};

// Component for a single trust item
const TrustItem = ({ icon, title, description, delay }) => (
  <motion.div
    className="trust-item"
    variants={TrustItemVariants}
    style={{
      flex: 1,
      minWidth: '200px',
      padding: '1.5rem',
      borderRadius: '15px',
      background: 'white',
      boxShadow: '0 8px 16px rgba(160,124,79,0.05)',
      textAlign: 'center',
      transition: 'transform 0.3s',
    }}
    whileHover={{ y: -5, boxShadow: '0 12px 24px rgba(160,124,79,0.1)' }}
    transition={{ delay }}
  >
    <div style={{ color: '#a07c4f', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
      {icon}
    </div>
    <h3 style={{ fontSize: '1.1rem', color: '#333', marginBottom: '0.4rem' }}>{title}</h3>
    <p style={{ fontSize: '0.9rem', color: '#666' }}>{description}</p>
  </motion.div>
);

// New Trust Section Component
const TrustSection = () => (
  <motion.section
    style={{
      padding: '3rem 1rem',
      backgroundColor: '#f9f8f3',
      borderTop: '1px solid #eee',
      borderBottom: '1px solid #eee',
    }}
    variants={fadeInVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
  >
    <div
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        justifyContent: 'space-around',
      }}
    >
      <TrustItem
        icon="✨"
        title="Artisan Crafted"
        description="Every piece is handmade with devotion and heritage techniques."
        delay={0.1}
      />
      <TrustItem
        icon="💎"
        title="Certified Quality"
        description="Tested and assured for purity and lasting brilliance."
        delay={0.2}
      />
      <TrustItem
        icon="📦"
        title="Secure Shipping"
        description="Fast, insured shipping with complementary luxury gift boxes."
        delay={0.3}
      />
      <TrustItem
        icon="🔄"
        title="Easy Returns"
        description="Hassle-free 30-day policy, because your satisfaction is key."
        delay={0.4}
      />
    </div>
  </motion.section>
);

function HomePage({ session }) {
  const { products, cart, addToCart, updateQuantity } = useCart();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [loading, setLoading] = useState(!products || products.length === 0);
  const [wishlist, setWishlist] = useState(new Set());
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [saleItems, setSaleItems] = useState([]);
  const [visibleProductCount, setVisibleProductCount] = useState(12);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    setLoading(!products || products.length === 0);
    const timer = setTimeout(() => {
      if (!products || products.length === 0) setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [products]);

  useEffect(() => {
    const fetchWishlist = async () => {
      if (session) {
        const { data } = await supabase
          .from('wishlist')
          .select('product_id')
          .eq('user_id', session.user.id);
        if (data) setWishlist(new Set(data.map((item) => item.product_id)));
      } else {
        setWishlist(new Set());
      }
    };
    fetchWishlist();
  }, [session]);

  useEffect(() => {
    if (products && products.length > 0) {
      setLoading(false);
      const handmadeProducts = products.filter(
        (p) => Array.isArray(p.tags) && p.tags.includes('handmade')
      );
      const viewedIds = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
      const viewedProducts = viewedIds
        .map((id) => handmadeProducts.find((p) => p.id === id))
        .filter(Boolean);
      setRecentlyViewed(viewedProducts);
      const sortedByNew = [...handmadeProducts].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
      setNewArrivals(sortedByNew.slice(0, 8));
      setBestSellers(
        handmadeProducts.filter((p) => p.badge === 'HOT SELLING').slice(0, 8)
      );
      setSaleItems(
        handmadeProducts
          .filter((p) => p.originalPrice && p.originalPrice > p.price)
          .slice(0, 8)
      );
    } else {
      setLoading(true);
    }
  }, [products]);

  const toggleWishlist = async (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    if (!session) {
      toast.error('Please log in to use the wishlist!');
      return;
    }
    const isWishlisted = wishlist.has(product.id);
    if (isWishlisted) {
      const { error } = await supabase
        .from('wishlist')
        .delete()
        .match({ user_id: session.user.id, product_id: product.id });
      if (error) toast.error('Could not remove from wishlist.');
      else {
        setWishlist((prev) => {
          const newW = new Set(prev);
          newW.delete(product.id);
          return newW;
        });
        toast.success(`${product.name} removed from wishlist!`);
      }
    } else {
      const { error } = await supabase
        .from('wishlist')
        .insert({ user_id: session.user.id, product_id: product.id });
      if (error) toast.error('Could not add to wishlist.');
      else {
        setWishlist((prev) => new Set(prev).add(product.id));
        toast.success(`${product.name} added to wishlist!`);
      }
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    const productsToFilter = Array.isArray(products) ? products : [];
    let filtered = productsToFilter.filter(
      (p) => Array.isArray(p.tags) && p.tags.includes('handmade')
    );
    if (searchTerm)
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    filtered = filtered.filter((p) => {
      const min = minPrice || 0;
      const max = maxPrice || Infinity;
      return p.price >= min && p.price <= max;
    });
    if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, searchTerm, minPrice, maxPrice, sortBy]);

  if (loading) {
    return (
      <div className="skeleton-loader">
        {/* <div className="brand-marquee-skeleton" /> */}
        <div className="hero-section-skeleton" />
        <div className="filters-container-skeleton" />
        <div className="shop-controls-skeleton" />
        <h2 className="page-title">Handmade Jewellery Collection</h2>
        <div className="products">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
        <div className="load-more-container">
          <div
            className="skeleton-button"
            style={{ width: '200px', height: '40px', margin: '0 auto' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#f9f8f3', paddingTop: '0' }}>
      {/* Brand Marquee (Commented out) */}
      

      {/* === Video Hero Section(s) === */}
      <VideoHeroSection
        videoSrc="https://adivoyhhwqevflxmtene.supabase.co/storage/v1/object/public/look-images/generated-video.mp4"
        headline="Cultural Luxury"
        subheadline="Inspired by Indian heritage, crafted for the world."
        ctaText="Discover Collection"
        onCtaClick={() => {
          const t = document.querySelector('.page-title');
          if (t) t.scrollIntoView({ behavior: 'smooth' });
        }}
      />
      
      {/* ==== NEWLY ADDED TRUST SECTION ==== */}
      <TrustSection />
      {/* =================================== */}
      
      {/* ==== NEW ARRIVALS ==== */}
      <section className="product-section-with-bg">
        <div className="section-bg-motif" />
        <div className="section-bg-particles" />
      {newArrivals.length > 0 && (
        <motion.div
          style={{ margin: "3rem 0 2rem 0" }}
          variants={fadeInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2 className="page-title" style={{ marginBottom: "1.1rem" }}>New Arrivals</h2>
          <motion.div
            className="products"
            variants={gridContainerVariants}
            initial="hidden"
            animate="show"
          >
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                setQuickViewProduct={setQuickViewProduct}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
      </section>

      {/* Optional: Second VideoHeroSection here if desired */}
<VideoHeroSection
        videoSrc="https://adivoyhhwqevflxmtene.supabase.co/storage/v1/object/public/look-images/video.mp4"
        headline="Artistry in Every Detail"
        subheadline="Handmade jewellery, crafted with devotion for luxury that lasts."
        ctaText="See Artisanship"
        onCtaClick={() => {
          const t = document.querySelector('.page-title');
          if (t) t.scrollIntoView({ behavior: 'smooth' });
        }}
      />
      
      {/* ==== PRODUCT COLLECTION SECTION ==== */}
      <section className="product-section-with-bg">
        <div className="section-bg-motif" />
        <div className="section-bg-particles" />
      <motion.h2
        className="page-title"
        style={{ marginTop: '3rem' }}
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        Handmade Jewellery Collection
      </motion.h2>

      {/* -- The products grid with the integrated Load More button -- */}
      <motion.div
        className="products"
        variants={gridContainerVariants}
        initial="hidden"
        animate="show"
      >
        {filteredAndSortedProducts.slice(0, visibleProductCount).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            setQuickViewProduct={setQuickViewProduct}
          />
        ))}
        {/* Integrated Load More button as last grid item */}
        {visibleProductCount < filteredAndSortedProducts.length && (
          <button
            className="load-more-button"
            onClick={() => setVisibleProductCount((c) => c + 12)}
            style={{
              fontSize: '1.1rem',
              padding: '0.75rem 2rem',
              borderRadius: '30px',
              margin: '2.5rem auto 0 auto',
              background: '#fff',
              color: '#a07c4f',
              border: '2px solid #a07c4f',
              fontWeight: 700,
              fontFamily: 'Montserrat, sans-serif',
              boxShadow: '0 2px 10px rgba(160,124,79,0.10)',
              transition: 'background 0.18s, color 0.18s, border-color 0.18s',
              display: 'block',
            }}
          >
            Load More
          </button>
        )}
      </motion.div>
      </section>
{/* ==== JOIN ZEORAA FAMILY SECTION ==== */}
      <motion.section
        className="join-family-section"
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          margin: '5rem auto 3rem auto',
          padding: '4rem 2rem',
          maxWidth: '1200px',
          background: 'linear-gradient(135deg, #fefefe, #fff0e0)',
          borderRadius: '25px',
          textAlign: 'center',
          boxShadow: '0 10px 30px rgba(160,124,79,0.15)',
        }}
      >
        <motion.h2
          style={{
            fontFamily: 'serif',
            fontSize: '2.5rem',
            color: '#a07c4f',
            marginBottom: '1rem',
            letterSpacing: '1px',
          }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          ✨ Join the Zeoraa Family ✨
        </motion.h2>
        <p
          style={{
            fontSize: '1.2rem',
            color: '#5C4033',
            marginBottom: '2rem',
            maxWidth: '700px',
            margin: '0.5rem auto 2.5rem auto',
          }}
        >
          Unlock Exclusive Early Access to New Collections, Special Promotions, and a peek into the world of Indian Artisanship.
        </p>
        <motion.button
          className="join-now-button"
          whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(160,124,79,0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            // Placeholder for actual sign-up/link logic
            toast.success('Welcome to the family! (Placeholder Action)');
            // Replace with navigation to a sign-up page or open a modal
          }}
          style={{
            fontSize: '1.2rem',
            padding: '1rem 3rem',
            borderRadius: '50px',
            background: '#a07c4f',
            color: '#ffffff',
            border: 'none',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontFamily: 'Montserrat, sans-serif',
          }}
        >
          Sign Up & Get 10% Off
        </motion.button>
      </motion.section>

{/* ============================================= */}

      {/* ==== RECENTLY VIEWED ==== */}
      <section className="product-section-with-bg">
        <div className="section-bg-motif" />
        <div className="section-bg-particles" />
      {recentlyViewed.length > 0 && (
        <motion.div
          style={{ margin: "3rem 0 2rem 0" }}
          variants={fadeInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2 className="page-title" style={{ marginBottom: "1.1rem" }}>Recently Viewed</h2>
          <motion.div
            className="products"
            variants={gridContainerVariants}
            initial="hidden"
            animate="show"
          >
            {recentlyViewed.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                setQuickViewProduct={setQuickViewProduct}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
      </section>
     
      {/* Modals */}
      <AnimatePresence>
        {quickViewProduct && (
          <QuickViewModal
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            addToCart={addToCart}
            cart={cart}
            updateQuantity={updateQuantity}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default HomePage;