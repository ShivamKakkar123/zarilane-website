// src/pages/AdminOrdersPage.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../SupabaseClient.js';

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select(`*, user:users(email)`) // Fetches related user email
        .order('created_at', { ascending: false });
      
      if (error) console.error(error);
      else setOrders(data);
      setLoading(false);
    };
    getOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    const { error } = await supabase.from('orders').update({ status: newStatus }).eq('id', orderId);
    if (error) {
        alert(error.message);
    } else {
        setOrders(orders.map(o => o.id === orderId ? {...o, status: newStatus} : o));
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="admin-page-container">
      <h1>Customer Orders</h1>
      <table className="product-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.user?.email || 'N/A'}</td>
              <td>₹{order.total_amount}</td>
              <td>{order.status}</td>
              <td>{order.shipping_address?.name}, {order.shipping_address?.city}</td>
              <td>
                <button onClick={() => updateStatus(order.id, 'Shipped')} className="action-button">Mark as Shipped</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default AdminOrdersPage;