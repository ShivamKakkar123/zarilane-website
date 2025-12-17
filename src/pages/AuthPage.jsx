import React, { useState } from 'react';
import { supabase } from '../SupabaseClient.js';
import { useNavigate, useLocation } from 'react-router-dom';
import './AuthPage.css'; // 1. Make sure to import the CSS

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState(''); // 2. Add state for full name
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  // Get the page the user was on, or default to homepage
  const from = location.state?.from?.pathname || "/";

  const handleAuth = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // --- HANDLE LOGIN ---
        const { error } = await supabase.auth.signInWithPassword({ 
          email, 
          password 
        });
        if (error) throw error;
        navigate(from, { replace: true }); // Redirect to previous page or home
      } else {
        // --- HANDLE SIGN UP ---
        // 3. Pass the full_name in the 'options.data'
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName 
            }
          }
        });
        if (error) throw error;
        alert('Signup successful! Please check your email to confirm your account.');
        // Switch to login form after successful signup
        setIsLogin(true); 
      }
    } catch (error) {
      alert(error.error_description || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Use the CSS class names for styling
    <div className="auth-page-container">
      <div className="auth-form-card">
        <h2>{isLogin ? 'Login to Zeoraa' : 'Create Your Account'}</h2>
        <p>
          {isLogin 
            ? `Welcome back! Log in to continue to ${from === "/" ? "the homepage" : from}` 
            : 'Get started with your new account.'}
        </p>

        <form onSubmit={handleAuth} className="auth-form">
          
          {/* --- 4. Conditionally show Full Name input --- */}
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                placeholder="e.g. Shivam Kakkar"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Your email</label>
            <input
              id="email"
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Your password</label>
            <input
              id="password"
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
            />
          </div>
          
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
          </button>
        </form>
        
        <button onClick={() => setIsLogin(!isLogin)} className="toggle-auth-button">
          {isLogin ? 'Need an account? Sign Up' : 'Have an account? Login'}
        </button>
      </div>
    </div>
  );
}

export default AuthPage;
