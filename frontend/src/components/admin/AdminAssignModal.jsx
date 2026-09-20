import React from 'react';

const AdminAssignModal = ({
  isOpen,
  assignType,
  selectedApp,
  selectedUserId,
  reviewers,
  inspectors,
  onSelectUserId,
  onClose,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card p-4">
        <h3 className="modal-title mb-3">
          Assign {assignType === 'reviewer' ? 'Reviewer' : 'Inspector'}
        </h3>
        <p className="text-sm text-muted mb-3">
          Application ID: #{selectedApp?.id}
        </p>
        <div className="form-group mb-4">
          <label>Select Staff Member</label>
          <select
            className="form-control"
            value={selectedUserId}
            onChange={(e) => onSelectUserId(e.target.value)}
          >
            <option value="">-- Choose User --</option>
            {(assignType === 'reviewer' ? reviewers : inspectors).map((u) => (
              <option key={u.id} value={u.id}>
                {u.username} ({u.role})
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 justify-end">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={onConfirm}>
            Confirm Assignment
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminAssignModal;
