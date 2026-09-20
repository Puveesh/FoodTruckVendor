import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  if (!message) return null;
  return (
    <div className="error-card">
      <div className="error-icon">⚠️</div>
      <div className="error-content">
        <h4 className="error-title">An Error Occurred</h4>
        <p className="error-message-text">{message}</p>
      </div>
      {onRetry && (
        <button className="btn btn-secondary btn-sm" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
