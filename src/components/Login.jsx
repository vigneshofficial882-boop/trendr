import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

function Login({ setCurrentUser }) {
  const navigate = useNavigate();

  const [formData, setFormData]       = useState({ username: '', password: '' });
  const [error, setError]             = useState('');
  const [loading, setLoading]         = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Both fields are required.');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);

    // Validate credentials against localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const match = users.find(
      (u) =>
        u.username.toLowerCase() === formData.username.trim().toLowerCase() &&
        u.password === formData.password
    );

    if (!match) {
      setError('Invalid username or password. Please try again.');
      return;
    }

    // Save session (without password)
    setCurrentUser({ id: match.id, username: match.username });
    navigate('/dashboard');
  };

  // Reusable TrendR SVG logo
  const TrendRLogo = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-label="TrendR logo">
      <rect width="40" height="40" rx="12" fill="#01696f" />
      <rect x="8"  y="24" width="5" height="9"  rx="1.5" fill="rgba(255,255,255,0.35)" />
      <rect x="16" y="18" width="5" height="15" rx="1.5" fill="rgba(255,255,255,0.6)" />
      <rect x="24" y="11" width="5" height="22" rx="1.5" fill="white" />
      <polyline points="9,22 17,15 25,9 31,9"
        stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <polyline points="27,7 31,9 29,13"
        stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );

  return (
    <div className="auth-page">
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />

      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <TrendRLogo />
          <span className="auth-logo-text">TrendR</span>
        </div>

        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">Sign in to your TrendR account</p>

        <form onSubmit={handleSubmit} noValidate className="auth-form">

          {/* Username */}
          <div className="form-group">
            <label htmlFor="username" className="form-label">Username</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <input
                id="username" name="username" type="text"
                className="form-input" placeholder="Enter your username"
                value={formData.username} onChange={handleChange}
                autoComplete="username" autoFocus
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input
                id="password" name="password"
                type={showPassword ? 'text' : 'password'}
                className="form-input" placeholder="Enter your password"
                value={formData.password} onChange={handleChange}
                autoComplete="current-password"
              />
              <button type="button" className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                }
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-error" role="alert">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading
              ? <span className="btn-loading"><span className="spinner" />Signing in…</span>
              : 'Sign In'}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{' '}
          <Link to="/register" className="auth-link">Create one</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;