import React from 'react';

const VendorSuccessModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card text-center p-4">
        <div className="empty-icon">🎉</div>
        <h3 className="my-2">Application Submitted Successfully</h3>
        <p className="text-muted mb-4">
          Your food truck vendor license application has been created and submitted for review.
        </p>
        <button className="btn btn-primary" onClick={onClose}>
          View Applications
        </button>
      </div>
    </div>
  );
};

export default VendorSuccessModal;
