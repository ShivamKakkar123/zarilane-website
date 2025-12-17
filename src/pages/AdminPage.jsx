// src/pages/AdminPage.jsx - Final Corrected Version
import React, { useState, useEffect } from 'react';
import { supabase } from '../SupabaseClient.js';
import { Link } from 'react-router-dom';

function AdminPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // This function fetches all products from the database
  const getProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;
      
      if (data) {
        setProducts(data);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };
  
  // This effect runs the fetch function when the page loads
  useEffect(() => {
    getProducts();
  }, []);

  // Function to delete a product
  const deleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product? This cannot be undone.')) {
      try {
        const { error } = await supabase
          .from('products')
          .delete()
          .eq('id', productId);

        if (error) throw error;

        // Update the UI by removing the product from the state
        setProducts(products.filter(p => p.id !== productId));
        alert('Product deleted successfully!');
      } catch (error) {
        alert(error.message);
      }
    }
  };

  if (loading) {
    return <div className="admin-page-container"><p>Loading products...</p></div>;
  }

  return (
    <div className="admin-page-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <Link to="/admin/new" className="action-button">Add New Product</Link>
      </div>
      <p>Manage your products from here. You have {products.length} products in your store.</p>
      
      <table className="product-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Tags</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>
                <img src={product.image} alt={product.name} className="product-table-image" />
              </td>
              <td>{product.name}</td>
              <td>₹{product.price}</td>
              <td>{Array.isArray(product.tags) ? product.tags.join(', ') : ''}</td>
              <td>
                <Link to={`/admin/edit/${product.id}`} className="action-button">Edit</Link>
                <button onClick={() => deleteProduct(product.id)} className="action-button delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPage;