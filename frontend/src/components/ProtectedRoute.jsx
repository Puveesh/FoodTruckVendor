import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, token, role, allowedRoles }) => {
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    const userRole = (role || '').toUpperCase().replace('ROLE_', '');
    const allowed = allowedRoles.map((r) => r.toUpperCase());
    if (!allowed.includes(userRole)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
