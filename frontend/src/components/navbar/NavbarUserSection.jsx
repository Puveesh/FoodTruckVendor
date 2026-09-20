import React from 'react';
import { Link } from 'react-router-dom';
import { formatRole } from '../../api';

const NavbarUserSection = ({ token, user, role, onLogoutClick, onLinkClick }) => {
  return (
    <div className="navbar-user-section">
      {token ? (
        <div className="user-info">
          <span className="user-details-pill">
            <span className="username-text">{user}</span>
            <span className="role-badge">({formatRole(role)})</span>
          </span>
          <button onClick={onLogoutClick} className="btn-logout">
            Logout
          </button>
        </div>
      ) : (
        <div className="auth-buttons">
          <Link to="/login" className="btn-nav-login" onClick={onLinkClick}>
            Login
          </Link>
          <Link to="/register" className="btn-nav-register" onClick={onLinkClick}>
            Register
          </Link>
        </div>
      )}
    </div>
  );
};

export default NavbarUserSection;
