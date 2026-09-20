import React from 'react';
import { NavLink } from 'react-router-dom';

const NavbarLinks = ({ links, isLinkActive, onLinkClick }) => {
  return (
    <div className="navbar-links">
      {links.map((item, idx) => {
        const active = isLinkActive(item.path);
        return (
          <NavLink
            key={idx}
            to={item.path}
            className={active ? 'nav-link active-link' : 'nav-link'}
            onClick={onLinkClick}
          >
            {item.label}
          </NavLink>
        );
      })}
    </div>
  );
};

export default NavbarLinks;
