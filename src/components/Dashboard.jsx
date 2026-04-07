import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';

function Dashboard({ currentUser, setCurrentUser }) {
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Fetch user record for join date
  const allUsers  = JSON.parse(localStorage.getItem('users') || '[]');
  const userRecord = allUsers.find((u) => u.id === currentUser.id);
  const joinDate  = userRecord
    ? new Date(userRecord.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : 'Unknown';

  const handleLogout = () => {
    setCurrentUser(null); // clears localStorage via useEffect in App.jsx
    navigate('/login');
  };

  const initials = currentUser.username.slice(0, 2).toUpperCase();

  // TrendR logo SVG — reused at two sizes
  const TrendRLogo = ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-label="TrendR">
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
    <div className="dashboard-page">

      {/* ── Header ─────────────────────────────────── */}
      <header className="dashboard-header">
        <div className="header-logo">
          <TrendRLogo size={32} />
          <span className="header-app-name">TrendR</span>
        </div>

        <div className="header-right">
          <div className="header-avatar" aria-label={`Logged in as ${currentUser.username}`}>
            {initials}
          </div>
          <button className="btn-logout" onClick={() => setShowLogoutConfirm(true)}
            aria-label="Logout">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────── */}
      <main className="dashboard-main">

        {/* Welcome hero card */}
        <div className="welcome-card">
          <div className="welcome-avatar">{initials}</div>
          <div className="welcome-text">
            <h1 className="welcome-heading">
              Welcome back, <span className="username-highlight">{currentUser.username}</span>! 👋
            </h1>
            <p className="welcome-sub">You're successfully signed in to TrendR.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon stat-icon-green">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">Status</span>
              <span className="stat-value">Active</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-blue">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8"  y1="2" x2="8"  y2="6"/>
                <line x1="3"  y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">Member Since</span>
              <span className="stat-value">{joinDate}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-purple">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">Total Users</span>
              <span className="stat-value">{allUsers.length}</span>
            </div>
          </div>
        </div>

        {/* Account info card */}
        <div className="info-card">
          <h2 className="info-card-title">Account Information</h2>
          <div className="info-row">
            <span className="info-label">Username</span>
            <span className="info-value">{currentUser.username}</span>
          </div>
          <div className="info-row">
            <span className="info-label">User ID</span>
            <span className="info-value info-mono">#{currentUser.id}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Session</span>
            <span className="info-value">
              <span className="badge badge-active">● Active</span>
            </span>
          </div>
        </div>
      </main>

      {/* ── Logout Modal ────────────────────────────── */}
      {showLogoutConfirm && (
        <div className="modal-overlay" role="dialog" aria-modal="true"
          aria-labelledby="logout-title">
          <div className="modal-card">
            <h2 id="logout-title" className="modal-title">Sign out of TrendR?</h2>
            <p className="modal-body">You'll need to sign in again to access your account.</p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowLogoutConfirm(false)}>
                Cancel
              </button>
              <button className="btn-danger" onClick={handleLogout}>
                Yes, sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;