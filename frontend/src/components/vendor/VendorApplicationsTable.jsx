import React from 'react';

const VendorApplicationsTable = ({
  applications,
  loading,
  vendorMap,
  savedVendor,
  fallbackFormData,
}) => {
  return (
    <div>
      <div className="page-header flex-between mb-3">
        <div>
          <h2 className="page-title">Submitted Food Truck Vendor Applications</h2>
          <p className="page-subtitle">Vendor profile details and application status records.</p>
        </div>
        {!loading && (
          <span className="badge badge-primary font-bold">
            Total Applications: {applications.length}
          </span>
        )}
      </div>

      <div className="card p-0">
        <div className="table-responsive table-scroll-container">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Name</th>
                <th>Cuisine Specialties</th>
                <th>Operating Region</th>
                <th>Menu Highlights</th>
                <th>Phone Number</th>
                <th>Date</th>
                <th>Review</th>
                <th>Inspection</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td colSpan="10" className="text-center p-4 text-muted">
                    No applications submitted yet.
                  </td>
                </tr>
              ) : (
                applications.map((app) => {
                  const appVendor =
                    app.vendor ||
                    (app.vendorId ? vendorMap[app.vendorId] : null) ||
                    (app.vendorName ? vendorMap[app.vendorName] : null) ||
                    (savedVendor && app.vendorId && savedVendor.id === app.vendorId ? savedVendor : null) ||
                    {};

                  const nameVal =
                    app.vendorName ||
                    app.name ||
                    appVendor.name ||
                    app.vendor?.name ||
                    (savedVendor && (!app.vendorId || savedVendor.id === app.vendorId) ? savedVendor.name : null) ||
                    fallbackFormData?.name ||
                    'N/A';
                  const cuisineVal =
                    app.cuisineSpecialties ||
                    appVendor.cuisineSpecialties ||
                    app.vendor?.cuisineSpecialties ||
                    (savedVendor && (!app.vendorId || savedVendor.id === app.vendorId) ? savedVendor.cuisineSpecialties : null) ||
                    fallbackFormData?.cuisineSpecialties ||
                    'N/A';
                  const regionVal =
                    app.operatingRegion ||
                    appVendor.operatingRegion ||
                    app.vendor?.operatingRegion ||
                    (savedVendor && (!app.vendorId || savedVendor.id === app.vendorId) ? savedVendor.operatingRegion : null) ||
                    fallbackFormData?.operatingRegion ||
                    'N/A';
                  const menuVal =
                    app.menuHighlights ||
                    appVendor.menuHighlights ||
                    app.vendor?.menuHighlights ||
                    (savedVendor && (!app.vendorId || savedVendor.id === app.vendorId) ? savedVendor.menuHighlights : null) ||
                    fallbackFormData?.menuHighlights ||
                    'N/A';
                  const phoneVal =
                    app.phoneNumber ||
                    appVendor.phoneNumber ||
                    app.vendor?.phoneNumber ||
                    (savedVendor && (!app.vendorId || savedVendor.id === app.vendorId) ? savedVendor.phoneNumber : null) ||
                    fallbackFormData?.phoneNumber ||
                    'N/A';

                  return (
                    <tr key={app.id || app.applicationNumber}>
                      <td className="font-bold text-center-cell">#{app.id}</td>
                      <td className="font-bold">{nameVal}</td>
                      <td>{cuisineVal}</td>
                      <td>{regionVal}</td>
                      <td>{menuVal}</td>
                      <td>{phoneVal}</td>
                      <td className="nowrap-cell">{app.applicationDate || 'N/A'}</td>
                      <td>
                        <span className="badge badge-secondary">{app.reviewStatus || 'PENDING'}</span>
                      </td>
                      <td>
                        <span className="badge badge-secondary">{app.inspectionStatus || 'PENDING'}</span>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            (app.status || '').toUpperCase() === 'APPROVED'
                              ? 'badge-success'
                              : (app.status || '').toUpperCase() === 'REJECTED'
                              ? 'danger-badge'
                              : 'badge-warning'
                          }`}
                        >
                          {app.status || 'PENDING'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VendorApplicationsTable;
