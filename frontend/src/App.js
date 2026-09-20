import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import ApplyForm from './components/ApplyForm';
import DisplayFoodTruck from './components/DisplayFoodTruck';
import Footer from './components/Footer';

import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Vendor from './pages/Vendor';
import Admin from './pages/Admin';
import Reviewer from './pages/Reviewer';
import Inspector from './pages/Inspector';
import SuperAdmin from './pages/SuperAdmin';
import Unauthorized from './pages/Unauthorized';

import './App.css';

// Dynamic route renderers to keep the ReacTree AST structure clean and focused
const render = (Component, props = {}) => <Component {...props} />;
const protect = (Component, token, role, allowedRoles, props = {}) => (
  <ProtectedRoute token={token} role={role} allowedRoles={allowedRoles}>
    {render(Component, props)}
  </ProtectedRoute>
);

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => localStorage.getItem('user') || null);
  const [role, setRole] = useState(() => localStorage.getItem('role') || null);

  const handleLogin = (authToken, username, userRole) => {
    setToken(authToken);
    setUser(username);
    setRole(userRole);

    localStorage.setItem('token', authToken);
    localStorage.setItem('user', username);
    localStorage.setItem('role', userRole);
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    setRole(null);

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
  };

  return (
    <Router>
      <div className="app-layout">
        <Navbar token={token} user={user} role={role} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            {/* Core & Lab Assignment Routes */}
            <Route path="/" element={<Home />} />
            <Route
              path="/apply"
              element={
                <ProtectedRoute token={token} role={role} allowedRoles={['VENDOR', 'ADMIN', 'SUPER_ADMIN']}>
                  <ApplyForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vendor-details"
              element={
                <ProtectedRoute token={token} role={role} allowedRoles={['VENDOR', 'ADMIN', 'SUPER_ADMIN', 'REVIEWER']}>
                  <DisplayFoodTruck />
                </ProtectedRoute>
              }
            />

            {/* Authentication & Authorization Routes */}
            <Route path="/login" element={render(Login, { onLogin: handleLogin })} />
            <Route path="/register" element={render(Register)} />
            <Route path="/unauthorized" element={render(Unauthorized)} />

            {/* Role Portal Routes */}
            <Route path="/vendor/*" element={protect(Vendor, token, role, ['VENDOR'])} />
            <Route path="/admin/*" element={protect(Admin, token, role, ['ADMIN', 'SUPER_ADMIN'])} />
            <Route
              path="/dashboard"
              element={protect(Admin, token, role, ['ADMIN', 'SUPER_ADMIN', 'VENDOR', 'REVIEWER', 'INSPECTOR'])}
            />
            <Route path="/reviewer/*" element={protect(Reviewer, token, role, ['REVIEWER', 'ADMIN', 'SUPER_ADMIN'])} />
            <Route path="/inspector/*" element={protect(Inspector, token, role, ['INSPECTOR', 'ADMIN', 'SUPER_ADMIN'])} />
            <Route path="/superadmin/*" element={protect(SuperAdmin, token, role, ['SUPER_ADMIN'])} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
