import React from 'react';

const InspectorScheduleModal = ({
  isOpen,
  selectedAppId,
  approvedApps,
  inspDate,
  onSelectAppId,
  onInspDateChange,
  onClose,
  onSchedule,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card p-4">
        <h3 className="modal-title mb-3">Schedule Food Truck Inspection</h3>
        <div className="form-group mb-3">
          <label>Select Application</label>
          <select
            className="form-control"
            value={selectedAppId}
            onChange={(e) => onSelectAppId(e.target.value)}
          >
            <option value="">-- Choose Application --</option>
            {approvedApps.length === 0 ? (
              <option value="" disabled>
                No approved applications available
              </option>
            ) : (
              approvedApps.map((app) => (
                <option key={app.id} value={app.id}>
                  App ID #{app.id} - {app.vendor?.name || app.vendorName || `Vendor #${app.vendor?.id || app.id}`}
                </option>
              ))
            )}
          </select>
        </div>
        <div className="form-group mb-4">
          <label>Inspection Date</label>
          <input
            type="date"
            className="form-control"
            value={inspDate}
            onChange={(e) => onInspDateChange(e.target.value)}
          />
        </div>
        <div className="flex gap-2 justify-end">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={onSchedule}>
            Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default InspectorScheduleModal;
