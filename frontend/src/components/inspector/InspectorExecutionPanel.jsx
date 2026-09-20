import React from 'react';

const InspectorExecutionPanel = ({
  selectedInsp,
  remarks,
  onRemarksChange,
  onPass,
  onFail,
}) => {
  return (
    <div className="card">
      {selectedInsp ? (
        <div>
          <h3 className="card-title mb-3">
            Inspection Task #{selectedInsp.id}
          </h3>
          <div className="mb-2">
            <strong>Application Number:</strong> {selectedInsp.application?.applicationNumber || `App #${selectedInsp.application?.id}`}
          </div>
          <div className="mb-2">
            <strong>Vendor Name:</strong> {selectedInsp.application?.vendor?.name || selectedInsp.application?.vendorName || 'N/A'}
          </div>
          <div className="mb-2">
            <strong>Inspection Date:</strong> {selectedInsp.inspectionDate || 'N/A'}
          </div>
          <div className="mb-2">
            <strong>Current Status:</strong> <span className="badge badge-secondary">{selectedInsp.inspectionStatus}</span>
          </div>

          <div className="form-group mt-3 mb-3">
            <label>Field Remarks / Failure Rationale</label>
            <textarea
              className="form-control"
              rows="3"
              value={remarks}
              onChange={(e) => onRemarksChange(e.target.value)}
              placeholder="Enter inspection remarks (mandatory if failing)..."
            ></textarea>
          </div>

          <div className="flex gap-2">
            <button className="btn btn-success" onClick={onPass}>
              ✅ Pass Inspection
            </button>
            <button className="btn btn-danger" onClick={onFail}>
              ❌ Fail Inspection
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center p-4 text-muted">
          Select an inspection task from the left list to execute.
        </div>
      )}
    </div>
  );
};

export default InspectorExecutionPanel;
