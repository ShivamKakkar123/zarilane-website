import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

// This component protects routes for regular logged-in users
function ProtectedRoute({ session, children }) {
  const location = useLocation();

  if (!session) {
    // If the user is not logged in, redirect them to the auth page
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // If the user is logged in (session exists), show the page.
  return children;
}

export default ProtectedRoute;