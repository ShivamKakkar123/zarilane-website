import React from 'react';
import { motion } from 'framer-motion';

const gridContainerVariants = { show: { transition: { staggerChildren: 0.1 } } };
const fadeInVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };


const ProductSectionBanner = ({
    title,
    subtitle,
    products,
    sectionClass,
    ProductCard,
    wishlist,
    toggleWishlist,
    setQuickViewProduct,
}) => {
    return (
        <section className={`product-section-banner ${sectionClass}`} style={{ padding: '4rem 0', background: '#fff' }}>
            <motion.div
                style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
            >
                <h2 className="page-title" style={{ marginBottom: "0.5rem", color: '#a07c4f' }}>{title}</h2>
                <p style={{ fontSize: '1.2rem', color: '#4d4c4a', marginBottom: '2rem' }}>{subtitle}</p>
                
                <motion.div
                    className="products"
                    style={{ 
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '20px',
                        padding: '0 20px',
                    }}
                    variants={gridContainerVariants}
                    initial="hidden"
                    animate="show"
                >
                    {products.slice(0, 4).map((product) => ( // Show only the top 4
                        <ProductCard
                            key={product.id}
                            product={product}
                            wishlist={wishlist}
                            toggleWishlist={toggleWishlist}
                            setQuickViewProduct={setQuickViewProduct}
                        />
                    ))}
                </motion.div>
                
                <a href={`/shop?filter=${title.replace(/\s/g, '-')}`} 
                    className="view-all-button"
                    style={{
                        marginTop: '30px',
                        display: 'inline-block',
                        padding: '10px 30px',
                        border: '2px solid #a07c4f',
                        borderRadius: '30px',
                        color: '#a07c4f',
                        fontWeight: '700',
                        textDecoration: 'none',
                        transition: 'background 0.3s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#a07c4f'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                    View All {title}
                </a>
            </motion.div>
        </section>
    );
};

export default ProductSectionBanner;