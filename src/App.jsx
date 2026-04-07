import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  // Load session from localStorage on app start
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('authUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Sync session to localStorage whenever it changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('authUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('authUser');
    }
  }, [currentUser]);

  // Only logged-in users can access this route
  const ProtectedRoute = ({ children }) =>
    currentUser ? children : <Navigate to="/login" replace />;

  // Only logged-out users can access this route
  const PublicRoute = ({ children }) =>
    !currentUser ? children : <Navigate to="/dashboard" replace />;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login setCurrentUser={setCurrentUser} />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard currentUser={currentUser} setCurrentUser={setCurrentUser} />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;