import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../pages/CartContext.jsx';
import PromotionalPopup from './PromotionalPopups.jsx';

import headerLogo from '../assets/trans_zeoraa.png'; 
import { FaHeart, FaShoppingCart, FaSearch } from 'react-icons/fa';
import './Header.css';

const FREE_SHIPPING_THRESHOLD = 1000;
const NEAR_THRESHOLD_AMOUNT = 200;

// NEW UNIQUE MARQUEE CONTENT
// REVISED LUXURY MARQUEE CONTENT
// FINAL UNIQUE & EVOCATIVE LUXURY MARQUEE CONTENT
const MARQUEE_ITEMS = [
    { text: "DAYS TO MASTER. MOMENTS TO OWN.", icon: "⏱️" },
    { text: "COMPLIMENTARY LUXURY CASKET PRESENTATION", icon: "🎁" },
    { text: "PRIORITIZED, ASSURED WHITE GLOVE TRANSIT", icon: "🗝️" },
    { text: "THE ARTISAN'S SELECTION: HIGHEST GRADE COMPONENTS", icon: "⚜️" },
];
function Header({ session, handleSignOut }) {
    const { cart } = useCart();
    
    // ... (Pop-up State & Logic remains the same) ...
    const [showCartPopup, setShowCartPopup] = useState(false);
    const [cartPopupContent, setCartPopupContent] = useState(null);

    const cartTotal = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [cart]);

    const totalItems = useMemo(() => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }, [cart]);

    useEffect(() => {
        const amountNeeded = FREE_SHIPPING_THRESHOLD - cartTotal;
        const popupKey = 'promoPopupShown_freeShippingNear';
        const popupShown = sessionStorage.getItem(popupKey);

        if (cart.length > 0 && amountNeeded > 0 && amountNeeded <= NEAR_THRESHOLD_AMOUNT && !popupShown) {
            setCartPopupContent({
                title: "Almost There! 🎉",
                message: `You're only ₹${amountNeeded.toFixed(0)} away from FREE shipping! Add a little something extra?`,
                buttonText: "Keep Shopping",
            });
            setShowCartPopup(true);
            sessionStorage.setItem(popupKey, 'true');
        } else if (cartTotal >= FREE_SHIPPING_THRESHOLD || cart.length === 0) {
            setShowCartPopup(false);
            sessionStorage.removeItem(popupKey);
        }
    }, [cartTotal, cart.length]);

    const handleCloseCartPopup = () => {
        setShowCartPopup(false);
    };

    return (
        <>
            {/* 1. MAIN FIXED HEADER (90px height) */}
            <header className="main-header">
                <div className="header-content">
                    {/* Header Left: Search & Wishlist */}
                    <div className="header-left">
                        <Link to="/search" className="header-icon-link" aria-label="Search">
                            <FaSearch />
                            <span>Search</span>
                        </Link>
                        {session && (
                            <Link to="/wishlist" className="header-icon-link">
                                <FaHeart />
                                <span>Wishlist</span>
                            </Link>
                        )}
                    </div>

                    {/* Header Center: Logo (Main focus) */}
                    <div className="header-center">
                        <Link to="/">
                            <img src={headerLogo} alt="Zeoraa Luxury" className="header-logo" />
                        </Link>
                    </div>

                    {/* Header Right: Cart & Auth */}
                    <div className="header-right">
                        <Link to="/cart" className="header-icon-link">
                            <FaShoppingCart />
                            <span>Cart ({totalItems})</span>
                            {cartTotal > 0 && (
                                <span className="header-cart-total">₹{cartTotal.toFixed(0)}</span>
                            )}
                        </Link>
                        {session ? (
                            <button onClick={handleSignOut} className="header-auth-button">Logout</button>
                        ) : (
                            <Link to="/auth" className="header-auth-button">Login</Link>
                        )}
                    </div>
                </div>
            </header>

            {/* 2. FIXED MARQUEE BAR (40px height, sits at top: 90px) */}
            <div className="fixed-marquee-wrapper"> 
                <div className="marquee-bar">
                    {/* Repeat the items multiple times for a seamless scroll effect */}
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
                        <span key={index} className="marquee-item">
                            {item.icon} {item.text}
                        </span>
                    ))}
                </div>
            </div>
            
            {/* Render the Cart Pop-up */}
            {cartPopupContent && (
                <PromotionalPopup
                    isOpen={showCartPopup}
                    onClose={handleCloseCartPopup}
                    title={cartPopupContent.title}
                    message={cartPopupContent.message}
                    buttonText={cartPopupContent.buttonText}
                />
            )}
        </>
    );
}

export default Header;