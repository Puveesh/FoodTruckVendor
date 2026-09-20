import React from 'react';

const ReviewerApplicationsTable = ({ applications, onSelectApp }) => {
  return (
    <div className="card p-0">
      <div className="card-header">
        <h3 className="card-title">Assigned Applications</h3>
      </div>
      <div className="table-responsive table-scroll-container">
        <table className="table">
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Vendor</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-3 text-muted">
                  No applications assigned.
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app.id}>
                  <td className="font-bold">#{app.id}</td>
                  <td>{app.vendor?.name || app.vendorName || '-'}</td>
                  <td>
                    <span className="badge badge-secondary">{app.status || 'PENDING'}</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline"
                      onClick={() => onSelectApp(app)}
                    >
                      Select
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

export default ReviewerApplicationsTable;
