import React from 'react';

export const VendorStatsGrid = ({ applications }) => {
  const pendingCount = applications.filter(
    (a) => (a.status || '').toUpperCase() === 'PENDING'
  ).length;
  const approvedCount = applications.filter(
    (a) => (a.status || '').toUpperCase() === 'APPROVED'
  ).length;

  return (
    <div className="stats-grid mb-4">
      <div className="stat-card">
        <div className="stat-value">{applications.length}</div>
        <div className="stat-label">Total Applications</div>
      </div>
      <div className="stat-card warning">
        <div className="stat-value">{pendingCount}</div>
        <div className="stat-label">Pending Review</div>
      </div>
      <div className="stat-card success">
        <div className="stat-value">{approvedCount}</div>
        <div className="stat-label">Approved Licenses</div>
      </div>
    </div>
  );
};

export const VendorQuickActions = ({ onApplyClick }) => {
  return (
    <div className="card">
      <div className="card-header flex-between">
        <h3 className="card-title">Quick Actions</h3>
        <button className="btn btn-primary btn-sm" onClick={onApplyClick}>
          + Submit Application
        </button>
      </div>
      <div className="card-body">
        <p>Manage your food truck profile, upload business licenses, and track municipal inspections.</p>
      </div>
    </div>
  );
};

const VendorDashboardOverview = ({ applications, onApplyClick }) => {
  return (
    <div>
      <div className="dashboard-header mb-4">
        <h2>Vendor Dashboard</h2>
        <p className="text-muted">Food Truck Vendor System Overview</p>
      </div>

      <VendorStatsGrid applications={applications} />
      <VendorQuickActions onApplyClick={onApplyClick} />
    </div>
  );
};

export default VendorDashboardOverview;
