import React from 'react';
import { EyeIcon, EyeOffIcon } from '../Icons';

const SuperAdminCreateUserModal = ({
  isOpen,
  newUser,
  createError,
  showPassword,
  onUserChange,
  onTogglePassword,
  onClose,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card p-4">
        <h3 className="modal-title mb-3">Register New System Account</h3>
        {createError && <div className="alert alert-danger mb-3">{createError}</div>}
        <form onSubmit={onSubmit}>
          <div className="form-group mb-3">
            <label>Username</label>
            <input
              type="text"
              className="form-control"
              value={newUser.username}
              onChange={(e) => onUserChange('username', e.target.value)}
              placeholder="Enter username"
            />
          </div>
          <div className="form-group mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={newUser.email}
              onChange={(e) => onUserChange('email', e.target.value)}
              placeholder="Enter email address"
            />
          </div>
          <div className="form-group mb-3">
            <label>Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                value={newUser.password}
                onChange={(e) => onUserChange('password', e.target.value)}
                placeholder="Enter initial password"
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
          <div className="form-group mb-4">
            <label>Role</label>
            <select
              className="form-control"
              value={newUser.role}
              onChange={(e) => onUserChange('role', e.target.value)}
            >
              <option value="VENDOR">Vendor</option>
              <option value="ADMIN">Admin</option>
              <option value="REVIEWER">Reviewer</option>
              <option value="INSPECTOR">Inspector</option>
              <option value="SUPER_ADMIN">Super Admin</option>
            </select>
          </div>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SuperAdminCreateUserModal;
