import React from 'react';

const ReviewerDetailPanel = ({
  selectedApp,
  comments,
  onCommentsChange,
  onApprove,
  onReject,
}) => {
  return (
    <div className="card">
      {selectedApp ? (
        <div>
          <h3 className="card-title mb-3">
            Reviewing Application ID: #{selectedApp.id}
          </h3>
          <div className="mb-2">
            <strong>Vendor Name:</strong> {selectedApp.vendor?.name || selectedApp.vendorName || 'N/A'}
          </div>
          <div className="mb-2">
            <strong>Cuisine Specialties:</strong> {selectedApp.vendor?.cuisineSpecialties || 'N/A'}
          </div>
          <div className="mb-2">
            <strong>Operating Region:</strong> {selectedApp.vendor?.operatingRegion || 'N/A'}
          </div>
          <div className="mb-2">
            <strong>Phone Number:</strong> {selectedApp.vendor?.phoneNumber || 'N/A'}
          </div>

          <div className="form-group mt-3 mb-3">
            <label>Review Feedback / Rationale</label>
            <textarea
              className="form-control"
              rows="3"
              value={comments}
              onChange={(e) => onCommentsChange(e.target.value)}
              placeholder="Enter comments (mandatory if rejecting)..."
            ></textarea>
          </div>

          <div className="flex gap-2">
            <button className="btn btn-success" onClick={onApprove}>
              ✅ Approve
            </button>
            <button className="btn btn-danger" onClick={onReject}>
              ❌ Reject
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center p-4 text-muted">
          Select an application from the left panel to verify.
        </div>
      )}
    </div>
  );
};

export default ReviewerDetailPanel;
