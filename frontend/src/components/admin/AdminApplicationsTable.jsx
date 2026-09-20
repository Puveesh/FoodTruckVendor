import React from 'react';

const AdminApplicationsTable = ({ applications, onOpenAssignModal }) => {
  return (
    <div>
      <h2 className="page-title mb-3">Application Management</h2>
      <div className="card p-0">
        <div className="table-responsive table-scroll-container">
          <table className="table">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Vendor Name</th>
                <th>Date</th>
                <th>Status</th>
                <th>Reviewer</th>
                <th>Inspector</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center p-3 text-muted">
                    No applications found.
                  </td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app.id}>
                    <td className="font-bold">#{app.id}</td>
                    <td>{app.vendor?.name || app.vendorName || '-'}</td>
                    <td>{app.applicationDate || 'N/A'}</td>
                    <td>
                      <span className="badge badge-secondary">{app.status || 'PENDING'}</span>
                    </td>
                    <td>{app.reviewer?.username || 'Unassigned'}</td>
                    <td>{app.inspector?.username || 'Unassigned'}</td>
                    <td>
                      <div className="btn-group">
                        <button
                          className="btn btn-sm btn-outline"
                          onClick={() => onOpenAssignModal(app, 'reviewer')}
                        >
                          Assign Reviewer
                        </button>
                        <button
                          className="btn btn-sm btn-outline"
                          onClick={() => onOpenAssignModal(app, 'inspector')}
                        >
                          Assign Inspector
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminApplicationsTable;
