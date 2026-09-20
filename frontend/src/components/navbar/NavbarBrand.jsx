import React from 'react';
import { Link } from 'react-router-dom';

const NavbarBrand = ({ onLinkClick }) => {
  return (
    <Link to="/" className="navbar-brand" onClick={onLinkClick}>
      <span className="brand-title">Food Truck Vendor Application</span>
    </Link>
  );
};

export default NavbarBrand;
