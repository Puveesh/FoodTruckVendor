import React from 'react';
import { Link } from 'react-router-dom';
import { EyeIcon, EyeOffIcon } from '../Icons';

const LoginForm = ({
  username,
  password,
  showPassword,
  loading,
  error,
  onSubmit,
  onUsernameChange,
  onPasswordChange,
  onTogglePassword,
}) => {
  return (
    <div className="auth-card">
      <h2 className="auth-title">Login</h2>
      <p className="auth-subtitle">Food Truck Vendor Application System</p>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            className="form-control"
            value={username}
            onChange={onUsernameChange}
            placeholder="Enter username"
            disabled={loading}
            autoComplete="username"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <div className="password-input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              className="form-control"
              value={password}
              onChange={onPasswordChange}
              placeholder="Enter password"
              disabled={loading}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={onTogglePassword}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
          {loading ? 'Authenticating...' : 'Login'}
        </button>
      </form>

      <div className="auth-footer">
        Don't have an account? <Link to="/register">Register here</Link>
      </div>
    </div>
  );
};

export default LoginForm;
