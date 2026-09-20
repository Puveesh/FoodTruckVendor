import React from 'react';

const VendorLicensePermit = ({ onPrint }) => {
  return (
    <div className="card max-w-xl mx-auto text-center p-4">
      <div className="empty-icon">📜</div>
      <h3 className="my-2">Vendor License Permit</h3>
      <p className="text-muted mb-3">Official Food Truck Operating Authorization</p>
      <span className="badge badge-success text-sm p-2 mb-3">Status: ACTIVE</span>
      <br />
      <button className="btn btn-outline" onClick={onPrint}>
        Print License
      </button>
    </div>
  );
};

export default VendorLicensePermit;
