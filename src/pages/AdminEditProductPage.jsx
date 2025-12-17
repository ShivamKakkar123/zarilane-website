// src/pages/AdminEditProductPage.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../SupabaseClient.js';
import { useNavigate, useParams } from 'react-router-dom';

function AdminEditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  // === 1. NEW STATE FOR VIDEO URL ===
  const [productVideo, setProductVideo] = useState('');
  // ==================================
  const [tags, setTags] = useState('');
  const [stock_quantity, setStockQuantity] = useState(0);
  const [badge, setBadge] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        // Fetch all columns, including the new 'product_video'
        const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
        if (error) throw error;
        
        if (data) {
          setName(data.name);
          setPrice(data.price);
          setDescription(data.description || '');
          setImage(data.image);
          // === 2. LOAD EXISTING VIDEO URL FROM SUPABASE ===
          setProductVideo(data.product_video || '');
          // ===============================================
          setTags(Array.isArray(data.tags) ? data.tags.join(', ') : '');
          setStockQuantity(data.stock_quantity);
          setBadge(data.badge || '');
        }
      } catch (error) { alert(error.message); } 
      finally { setLoading(false); }
    };
    getProduct();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const tagsArray = tags.split(',').map(tag => tag.trim()).filter(t => t);
      
      const productData = {
        name, 
        price: parseInt(price), 
        description, 
        image, 
        // === 3. INCLUDE VIDEO URL IN THE UPDATE PAYLOAD ===
        product_video: productVideo || null,
        // ==================================================
        tags: tagsArray,
        stock_quantity: parseInt(stock_quantity),
        badge: badge || null
      };

      const { error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', id);
        
      if (error) throw error;
      alert('Product updated successfully!');
      navigate('/admin');
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) { return <div className="admin-page-container"><p>Loading product details...</p></div>; }

  return (
    <div className="admin-page-container">
      <h1>Edit Product</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        <label>Product Name:<input type="text" value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>Price (in ₹):<input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required /></label>
        <label>Description:<textarea value={description} onChange={(e) => setDescription(e.target.value)} /></label>
        <label>Image Filename:<input type="text" value={image} onChange={(e) => setImage(e.target.value)} required /></label>
        
        {/* === NEW INPUT FIELD FOR VIDEO URL (Same as New Product Page) === */}
        <label>
          Product Video URL (Supabase Public Link):
          <input 
            type="text" 
            value={productVideo} 
            onChange={(e) => setProductVideo(e.target.value)} 
            placeholder="e.g., https://[your_ref].supabase.co/.../demo.mp4"
          />
        </label>
        {/* =============================================================== */}

        <label>Tags (comma-separated):<input type="text" value={tags} onChange={(e) => setTags(e.target.value)} /></label>
        <label>Stock Quantity:<input type="number" value={stock_quantity} onChange={(e) => setStockQuantity(e.target.value)} required /></label>
        <label>Badge:<input type="text" value={badge} onChange={(e) => setBadge(e.target.value)} /></label>
        <button type="submit" className="action-button">Update Product</button>
      </form>
    </div>
  );
}
export default AdminEditProductPage;