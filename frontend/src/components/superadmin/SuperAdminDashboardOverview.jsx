import React from 'react';

export const SuperAdminStatsGrid = ({ users }) => {
  const vendorCount = users.filter((u) =>
    (u.role || '').toUpperCase().includes('VENDOR')
  ).length;
  const staffCount = users.filter(
    (u) => !(u.role || '').toUpperCase().includes('VENDOR')
  ).length;

  return (
    <div className="stats-grid mb-4">
      <div className="stat-card">
        <div className="stat-value">{users.length}</div>
        <div className="stat-label">Total System Users</div>
      </div>
      <div className="stat-card primary">
        <div className="stat-value">{vendorCount}</div>
        <div className="stat-label">Vendor Accounts</div>
      </div>
      <div className="stat-card success">
        <div className="stat-value">{staffCount}</div>
        <div className="stat-label">Administrative Staff</div>
      </div>
    </div>
  );
};

const SuperAdminDashboardOverview = ({ users }) => {
  return (
    <div>
      <div className="dashboard-header mb-4">
        <h2>Super Administrator Executive Dashboard</h2>
        <p className="text-muted">Global system administration, security, and user management.</p>
      </div>

      <SuperAdminStatsGrid users={users} />
    </div>
  );
};

export default SuperAdminDashboardOverview;
