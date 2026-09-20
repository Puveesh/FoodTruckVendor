import React from 'react';

const VendorProfileCard = ({ profileVendor }) => {
  return (
    <div className="card max-w-2xl mx-auto">
      <h2 className="card-title mb-2">My Vendor Profile</h2>
      <p className="text-muted mb-4">Latest registered food truck information.</p>
      <div className="form-group">
        <label>Vendor Name</label>
        <input type="text" className="form-control" value={profileVendor?.name || ''} readOnly />
      </div>
      <div className="form-group">
        <label>Cuisine Specialties</label>
        <input type="text" className="form-control" value={profileVendor?.cuisineSpecialties || ''} readOnly />
      </div>
      <div className="form-group">
        <label>Operating Region</label>
        <input type="text" className="form-control" value={profileVendor?.operatingRegion || ''} readOnly />
      </div>
      <div className="form-group">
        <label>Menu Highlights</label>
        <input type="text" className="form-control" value={profileVendor?.menuHighlights || ''} readOnly />
      </div>
      <div className="form-group">
        <label>Phone Number</label>
        <input type="text" className="form-control" value={profileVendor?.phoneNumber || ''} readOnly />
      </div>
    </div>
  );
};

export default VendorProfileCard;
