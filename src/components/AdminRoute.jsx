// src/components/AdminRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

function AdminRoute({ session, children }) {
  const isAdmin = session?.user?.email === import.meta.env.VITE_ADMIN_EMAIL;

  if (!isAdmin) {
    // If the user is not the admin, redirect them to the homepage
    return <Navigate to="/" replace />;
  }

  // If the user is the admin, show the page content
  return children;
}

export default AdminRoute;