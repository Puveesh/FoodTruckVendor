import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import NavbarBrand from './navbar/NavbarBrand';
import NavbarLinks from './navbar/NavbarLinks';
import NavbarUserSection from './navbar/NavbarUserSection';

const Navbar = ({ token, user, role, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogoutClick = () => {
    setIsMobileMenuOpen(false);
    onLogout();
    navigate('/login');
  };

  const isLinkActive = (itemPath) => {
    const currentFull = location.pathname + location.search;
    if (itemPath.includes('?')) {
      return currentFull === itemPath;
    }
    return location.pathname === itemPath && (!location.search || location.search === '?tab=dashboard');
  };

  const getNavLinks = () => {
    if (!token) {
      return [
        { path: '/', label: 'Home' },
      ];
    }

    const cleanRole = (role || '').toUpperCase().replace('ROLE_', '');

    switch (cleanRole) {
      case 'VENDOR':
        return [
          { path: '/vendor', label: 'Dashboard' },
          { path: '/vendor-details', label: 'My Applications' },
          { path: '/vendor?tab=license', label: 'License' },
        ];
      case 'ADMIN':
        return [
          { path: '/admin', label: 'Dashboard' },
          { path: '/admin?tab=applications', label: 'Applications' },
          { path: '/admin?tab=vendors', label: 'Vendors' },
          { path: '/admin?tab=reports', label: 'Reports' },
        ];
      case 'REVIEWER':
        return [
          { path: '/reviewer', label: 'Dashboard' },
        ];
      case 'INSPECTOR':
        return [
          { path: '/inspector', label: 'Dashboard' },
        ];
      case 'SUPER_ADMIN':
        return [
          { path: '/superadmin', label: 'Dashboard' },
          { path: '/admin?tab=applications', label: 'Applications' },
          { path: '/admin?tab=vendors', label: 'Vendors' },
          { path: '/superadmin?tab=users', label: 'User Management' },
          { path: '/admin?tab=reports', label: 'Reports' },
        ];
      default:
        return [{ path: '/', label: 'Home' }];
    }
  };

  const links = getNavLinks();

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left Side Brand */}
        <NavbarBrand onLinkClick={handleLinkClick} />

        {/* Mobile Hamburger Toggle Button */}
        <button
          className="navbar-toggle-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        {/* Dynamic Center Links & Right User Credentials Container */}
        <div className={`navbar-content ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <NavbarLinks links={links} isLinkActive={isLinkActive} onLinkClick={handleLinkClick} />
          <NavbarUserSection
            token={token}
            user={user}
            role={role}
            onLogoutClick={handleLogoutClick}
            onLinkClick={handleLinkClick}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
