import React from 'react';

const InspectorApprovedApplicationsTable = ({ approvedApps, onSelectAppForSchedule }) => {
  return (
    <div className="card p-0 mb-4">
      <div className="card-header flex-between">
        <h3 className="card-title">Applications Approved by Reviewers ({approvedApps.length})</h3>
      </div>
      <div className="table-responsive table-scroll-container">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Vendor Name</th>
              <th>Specialties</th>
              <th>Operating Region</th>
              <th>Review Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {approvedApps.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-3 text-muted">
                  No approved applications awaiting inspection.
                </td>
              </tr>
            ) : (
              approvedApps.map((app) => (
                <tr key={app.id}>
                  <td className="font-bold">#{app.id}</td>
                  <td>{app.vendor?.name || app.vendorName || '-'}</td>
                  <td>{app.vendor?.cuisineSpecialties || app.cuisineSpecialties || '-'}</td>
                  <td>{app.vendor?.operatingRegion || app.operatingRegion || '-'}</td>
                  <td>
                    <span className="badge badge-success">APPROVED</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => onSelectAppForSchedule(app.id)}
                    >
                      + Schedule Inspection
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

export default InspectorApprovedApplicationsTable;
