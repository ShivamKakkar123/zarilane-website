// src/pages/AdminNewProductPage.jsx
import React, { useState } from 'react';
import { supabase } from '../SupabaseClient.js';
import { useNavigate } from 'react-router-dom';

function AdminNewProductPage() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  // === NEW STATE FOR VIDEO URL ===
  const [productVideo, setProductVideo] = useState(''); 
  // ===============================
  const [tags, setTags] = useState('');
  const [stock_quantity, setStockQuantity] = useState(10); 
  const [badge, setBadge] = useState(''); 
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.copyAndPaste(event.preventDefault()); // Fix: Use event.preventDefault()

    try {
      const tagsArray = tags.split(',').map(tag => tag.trim()).filter(t => t);
      
      const productData = {
        name, 
        price: parseInt(price), 
        description, 
        image, 
        // === SEND THE NEW VIDEO FIELD TO SUPABASE ===
        product_video: productVideo || null,
        // ===========================================
        tags: tagsArray,
        stock_quantity: parseInt(stock_quantity),
        badge: badge || null 
      };

      const { error } = await supabase
        .from('products')
        .insert([productData]);
        
      if (error) throw error;
      alert('Product added successfully!');
      navigate('/admin');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="admin-page-container">
      <h1>Add New Product</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <label>Product Name:<input type="text" value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>Price (in ₹):<input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required /></label>
        <label>Description:<textarea value={description} onChange={(e) => setDescription(e.target.value)} /></label>
        
        <label>Image Filename (e.g., /new-earrings.jpg):<input type="text" value={image} onChange={(e) => setImage(e.target.value)} required /></label>
        
        {/* === NEW INPUT FIELD FOR VIDEO URL === */}
        <label>
          Product Video URL (Supabase Public Link):
          <input 
            type="text" 
            value={productVideo} 
            onChange={(e) => setProductVideo(e.target.value)} 
            placeholder="e.g., https://[your_ref].supabase.co/.../demo.mp4"
          />
        </label>
        {/* ======================================= */}

        <label>Tags (comma-separated):<input type="text" value={tags} onChange={(e) => setTags(e.target.value)} /></label>
        <label>Stock Quantity:<input type="number" value={stock_quantity} onChange={(e) => setStockQuantity(e.target.value)} required /></label>
        <label>Badge (e.g., "New Arrival", "Best Seller"):<input type="text" value={badge} onChange={(e) => setBadge(e.target.value)} /></label>
        
        <button type="submit" className="action-button">Add Product</button>
      </form>
    </div>
  );
}
export default AdminNewProductPage;