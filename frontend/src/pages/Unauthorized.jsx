import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container unauthorized-page text-center py-5">
      <div className="empty-icon">🚫</div>
      <h2>403 - Access Denied</h2>
      <p className="text-muted mb-4">You do not have permission to access this page.</p>
      <button className="btn btn-primary" onClick={() => navigate('/')}>
        Go to Home
      </button>
    </div>
  );
};

export default Unauthorized;
