import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react"; // 1. Import useMemo and useCallback
import { supabase } from '../SupabaseClient.js';
import toast from 'react-hot-toast';

// Create the context
export const CartContext = createContext();

// Create the provider component
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]); // Context needs to know about products for stock

  // Fetch all products on load (for stock checking)
  useEffect(() => {
    const getProducts = async () => {
      const { data } = await supabase.from('products').select('*');
      if (data) setProducts(data);
    };
    getProducts();
  }, []);

  // Check for session to clear cart on logout
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setCart([]);
      }
    });
    return () => subscription.unsubscribe();
  }, []);


  // 2. Wrap all functions in useCallback
  // This ensures the functions themselves don't change on re-renders
  const addToCart = useCallback((productToAdd) => {
    if (productToAdd.stock_quantity === 0) {
      toast.error(`${productToAdd.name} is out of stock.`);
      return;
    }

    setCart(currentCart => {
      const existingItem = currentCart.find(item => item.id === productToAdd.id);

      if (existingItem) {
        if (existingItem.quantity >= productToAdd.stock_quantity) {
          toast.error(`No more stock available for ${productToAdd.name}.`);
          return currentCart;
        }
        toast.success(`${productToAdd.name} added to cart!`);
        return currentCart.map(item =>
          item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      
      toast.success(`${productToAdd.name} added to cart!`);
      return [...currentCart, { ...productToAdd, quantity: 1 }];
    });
  }, []); // Empty dependency array as it only uses setCart

  const removeFromCart = useCallback((productId) => {
    setCart(currentCart => currentCart.filter(item => item.id !== productId));
    toast.success("Item removed from cart.");
  }, []); // Empty dependency array

  const updateQuantity = useCallback((productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    // Use the 'products' state here
    const product = products.find(p => p.id === productId);
    if (!product) return; 

    if (newQuantity > product.stock_quantity) {
      toast.error(`Only ${product.stock_quantity} in stock for ${product.name}.`);
      setCart(currentCart => currentCart.map(item => 
        item.id === productId ? { ...item, quantity: product.stock_quantity } : item 
      ));
      return;
    }

    setCart(currentCart => currentCart.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item 
    ));
  }, [products, removeFromCart]); // 3. Add 'products' and 'removeFromCart' as dependencies

  const clearCart = useCallback(() => {
    setCart([]);
  }, []); // Empty dependency array

  // 4. Memoize the context value
  // This object will only be re-created if 'cart' or 'products' state changes.
  const value = useMemo(() => ({
    cart,
    products,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }), [cart, products, addToCart, removeFromCart, updateQuantity, clearCart]);

  // 5. Pass the memoized value to the provider
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Create the custom hook
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};