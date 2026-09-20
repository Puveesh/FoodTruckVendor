import React from 'react';

const InspectorAssignedTable = ({ inspections, onSelectInspection }) => {
  return (
    <div className="card p-0">
      <div className="card-header">
        <h3 className="card-title">Assigned Inspections</h3>
      </div>
      <div className="table-responsive table-scroll-container">
        <table className="table">
          <thead>
            <tr>
              <th>Insp ID</th>
              <th>App Number</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {inspections.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center p-3 text-muted">
                  No inspections scheduled.
                </td>
              </tr>
            ) : (
              inspections.map((i) => (
                <tr key={i.id}>
                  <td className="font-bold">#{i.id}</td>
                  <td>{i.application?.applicationNumber || '-'}</td>
                  <td>{i.inspectionDate || 'N/A'}</td>
                  <td>
                    <span className="badge badge-secondary">{i.inspectionStatus || 'SCHEDULED'}</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline"
                      onClick={() => onSelectInspection(i)}
                    >
                      Perform
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InspectorAssignedTable;
