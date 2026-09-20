import React from 'react';

const HomeHero = ({ onNavigate }) => {
  return (
    <div className="hero-section">
      <h1 className="hero-title">Food Truck Vendor Application</h1>
      <p className="hero-description">
        Welcome to the official Food Truck Licensing and Vendor Application Management System.
        Digitizing the vendor registration, application submission, document verification,
        and municipal compliance inspection workflow.
      </p>
      <div className="hero-actions">
        <button className="btn btn-primary btn-lg" onClick={() => onNavigate('/apply')}>
          Become a Vendor
        </button>
        <button className="btn btn-secondary btn-lg" onClick={() => onNavigate('/login')}>
          Login
        </button>
        <button className="btn btn-outline btn-lg" onClick={() => onNavigate('/register')}>
          Register
        </button>
      </div>
    </div>
  );
};

export default HomeHero;
