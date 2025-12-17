import React, { useState, useEffect } from 'react';
import { supabase } from '../SupabaseClient'; // Import your Supabase client
import { Link } from 'react-router-dom';
import './AccountPage.css'; // Make sure this CSS file exists

function AccountPage({ session }) {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  
  // State for user's full name
  const [fullName, setFullName] = useState(null);
  const email = session?.user?.email || '';

  async function fetchProfile() {
    if (!session) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', session.user.id)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      if (data && data.full_name) setFullName(data.full_name);
    } catch (error) {
      console.error('Error fetching profile:', error.message);
    }
  }

  async function fetchOrders() {
    if (!session) return;

    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error.message);
    }
  }

  useEffect(() => {
    if (session) {
      setLoading(true);
      Promise.all([fetchProfile(), fetchOrders()]).finally(() => {
        setLoading(false);
      });
    }
  }, [session]);

  if (!session) {
    return (
      <div className="account-page-container account-page-with-bg">
        <div className="page-bg-motif" />
        <h1>Please Log In</h1>
        <p>You must be logged in to view your account details.</p>
        <Link to="/auth" className="account-auth-link">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="account-page-container account-page-with-bg">
      <div className="page-bg-motif" />
      <div className="account-header">
        <h1>My Account</h1>
        <p>
          Welcome back,&nbsp;
          <strong>{fullName || email}</strong>!
        </p>
      </div>

      <div className="order-history">
        <h2>Order History</h2>
        {loading && <p>Loading your orders...</p>}

        {!loading && orders.length === 0 && (
          <p>You have not placed any orders yet.</p>
        )}

        {!loading && orders.length > 0 && (
          <table className="order-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id.slice(0, 8)}...</td>
                  <td>{new Date(order.created_at).toLocaleDateString()}</td>
                  <td>₹{order.total_amount ? order.total_amount.toFixed(2) : '0.00'}</td>
                  <td>{order.status || 'Processing'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AccountPage;
