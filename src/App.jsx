import { useState, useEffect, useMemo } from "react"; 
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import "./App.css";
import { Toaster } from 'react-hot-toast'; 
import { supabase } from './SupabaseClient.js';

// --- COMPONENT & PAGE IMPORTS ---
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx'; // 👈 1. IMPORT PROTECTED ROUTE
import SplashScreen from './components/SplashScreen.jsx';
import HomePage from './pages/HomePage.jsx';
import CartPage from './pages/CartPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';
import AccountPage from './pages/AccountPage.jsx'; // 👈 2. IMPORT ACCOUNT PAGE

// --- INFORMATIONAL PAGES ---
import FounderPage from './pages/Founder.jsx'; 
import MyVisionPage from './pages/MyVision.jsx'; 
import MyStoryPage from './pages/MyStory.jsx'; 
import ContactPage from './pages/ContactPage.jsx';
import ShippingPolicyPage from './pages/ShippingPolicyPage.jsx';
import ReturnsPage from './pages/ReturnsPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderConfirmationPage from './pages/OrderConfirmationPage.jsx';

// --- ADMIN PAGES ---
import AdminPage from './pages/AdminPage.jsx';
import AdminNewProductPage from './pages/AdminNewProductPage.jsx';
import AdminEditProductPage from './pages/AdminEditProductPage.jsx';
import AdminOrdersPage from './pages/AdminOrdersPage.jsx';
// --- END OF IMPORTS ---

function App() {
const location = useLocation();
const [isLoading, setIsLoading] = useState(true);
const [session, setSession] = useState(null);
 useEffect(() => {
   const timer = setTimeout(() => setIsLoading(false), 2000);
 supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
 const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
 setSession(session);
 });
return () => { clearTimeout(timer); subscription.unsubscribe(); };
 }, []);

 const handleSignOut = async () => await supabase.auth.signOut();
 
 const pageVariants = { initial: { opacity: 0, y: 20 }, in: { opacity: 1, y: 0 }, out: { opacity: 0, y: -20 } };

 const memoizedRoutes = useMemo(() => (
 <Routes location={location} key={location.pathname}>
      <Route path="/" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><HomePage session={session} /></motion.div>} />
      <Route path="/cart" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><CartPage /></motion.div>} />
      <Route path="/product/:id" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><ProductDetailPage session={session} /></motion.div>} />
      <Route path="/auth" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><AuthPage /></motion.div>} />
      <Route path="/wishlist" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><WishlistPage session={session} /></motion.div>} />
      
      {/* 👈 3. ADD THE PROTECTED ACCOUNT ROUTE */}
      <Route 
        path="/account" 
        element={
          <ProtectedRoute session={session}>
            <motion.div variants={pageVariants} initial="initial" animate="in" exit="out">
              <AccountPage session={session} />
            </motion.div>
          </ProtectedRoute>
        } 
      />
      
      {/* --- Informational Routes --- */}
      <Route path="/founder" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><FounderPage /></motion.div>} />
      <Route path="/my-vision" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><MyVisionPage /></motion.div>} />
      <Route path="/my-story" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><MyStoryPage /></motion.div>} />
      <Route path="/contact" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><ContactPage /></motion.div>} />
      <Route path="/shipping-policy" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><ShippingPolicyPage /></motion.div>} />
      <Route path="/returns-and-exchanges" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><ReturnsPage /></motion.div>} />
      <Route path="/checkout" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><CheckoutPage /></motion.div>} />
      <Route path="/order-confirmation" element={<motion.div variants={pageVariants} initial="initial" animate="in" exit="out"><OrderConfirmationPage /></motion.div>} />

      {/* --- Admin Routes --- */}
      <Route path="/admin" element={<AdminRoute session={session}><AdminPage /></AdminRoute>} />
      <Route path="/admin/new" element={<AdminRoute session={session}><AdminNewProductPage /></AdminRoute>} />
      <Route path="/admin/edit/:id" element={<AdminRoute session={session}><AdminEditProductPage /></AdminRoute>} />
      <Route path="/admin/orders" element={<AdminRoute session={session}><AdminOrdersPage /></AdminRoute>} />
    </Routes>
 ), [location, session]); 

 if (isLoading) { return <SplashScreen />; }

return (
 <div className="App">
      <Toaster position="bottom-right" toastOptions={{ style: { background: 'var(--color-dark)', color: '#fff' } }} />
      <Header session={session} handleSignOut={handleSignOut} />
      <main className="main-content">
        <AnimatePresence mode="wait">
          {memoizedRoutes}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
);
}

export default App;