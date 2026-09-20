import React from 'react';
import { Link } from 'react-router-dom';
import { EyeIcon, EyeOffIcon } from '../Icons';

const RegisterForm = ({
  formData,
  showPassword,
  loading,
  error,
  successMsg,
  onChange,
  onSubmit,
  onTogglePassword,
}) => {
  return (
    <div className="auth-card">
      <h2 className="auth-title">Register Account</h2>
      <p className="auth-subtitle">Food Truck Vendor Application System</p>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            className="form-control"
            value={formData.username}
            onChange={onChange}
            placeholder="Enter username"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={onChange}
            placeholder="Enter email"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <div className="password-input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={onChange}
              placeholder="Enter password"
              disabled={loading}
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

        <div className="form-group">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            className="form-control"
            value={formData.role}
            onChange={onChange}
            disabled={loading}
          >
            <option value="VENDOR">Vendor</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <div className="auth-footer">
        Already have an account? <Link to="/login">Login here</Link>
      </div>
    </div>
  );
};

export default RegisterForm;
