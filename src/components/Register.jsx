import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ username: '', password: '', confirmPassword: '' });
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); setSuccess('');
  };

  // Validate all fields and return error string or ''
  const validate = () => {
    const { username, password, confirmPassword } = formData;
    if (!username.trim() || !password.trim() || !confirmPassword.trim())
      return 'All fields are required.';
    if (username.trim().length < 3)
      return 'Username must be at least 3 characters.';
    if (password.length < 6)
      return 'Password must be at least 6 characters.';
    if (password !== confirmPassword)
      return 'Passwords do not match.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);

    // Check for duplicate username (case-insensitive)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.some(
      (u) => u.username.toLowerCase() === formData.username.trim().toLowerCase()
    );
    if (exists) { setError('Username already taken. Please choose another.'); return; }

    // Save new user to localStorage
    const newUser = {
      id: Date.now(),
      username: formData.username.trim(),
      password: formData.password,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('users', JSON.stringify([...users, newUser]));

    setSuccess('Account created! Redirecting to login…');
    setFormData({ username: '', password: '', confirmPassword: '' });
    setTimeout(() => navigate('/login'), 1800);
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

  // Reusable eye toggle icon
  const EyeIcon = ({ visible }) => visible
    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;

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

        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join TrendR today — it's free</p>

        <form onSubmit={handleSubmit} noValidate className="auth-form">

          {/* Username */}
          <div className="form-group">
            <label htmlFor="reg-username" className="form-label">Username</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <input id="reg-username" name="username" type="text"
                className="form-input" placeholder="Min. 3 characters"
                value={formData.username} onChange={handleChange}
                autoComplete="username" autoFocus />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="reg-password" className="form-label">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input id="reg-password" name="password"
                type={showPassword ? 'text' : 'password'}
                className="form-input" placeholder="Min. 6 characters"
                value={formData.password} onChange={handleChange}
                autoComplete="new-password" />
              <button type="button" className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide' : 'Show'}>
                <EyeIcon visible={showPassword} />
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label htmlFor="reg-confirm" className="form-label">Confirm Password</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12l2 2 4-4"/>
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input id="reg-confirm" name="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                className="form-input" placeholder="Re-enter your password"
                value={formData.confirmPassword} onChange={handleChange}
                autoComplete="new-password" />
              <button type="button" className="toggle-password"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label={showConfirm ? 'Hide' : 'Show'}>
                <EyeIcon visible={showConfirm} />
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

          {/* Success */}
          {success && (
            <div className="alert alert-success" role="status">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              {success}
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading
              ? <span className="btn-loading"><span className="spinner" />Creating account…</span>
              : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;