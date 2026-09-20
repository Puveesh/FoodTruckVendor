import React from 'react';

export const AdminStatsGrid = ({ stats, fallbackAppCount }) => {
  return (
    <div className="stats-grid mb-4">
      <div className="stat-card">
        <div className="stat-value">{stats ? stats['Total Applications'] || 0 : fallbackAppCount}</div>
        <div className="stat-label">Total Applications</div>
      </div>
      <div className="stat-card warning">
        <div className="stat-value">{stats ? stats['Pending Applications'] || 0 : 0}</div>
        <div className="stat-label">Pending Reviews</div>
      </div>
      <div className="stat-card success">
        <div className="stat-value">{stats ? stats['Approved Applications'] || 0 : 0}</div>
        <div className="stat-label">Approved</div>
      </div>
      <div className="stat-card danger">
        <div className="stat-value">{stats ? stats['Rejected Applications'] || 0 : 0}</div>
        <div className="stat-label">Rejected</div>
      </div>
    </div>
  );
};

const AdminDashboardOverview = ({ stats, fallbackAppCount }) => {
  return (
    <div>
      <div className="dashboard-header mb-4">
        <h2>Administrator Dashboard</h2>
        <p className="text-muted">Food Truck Program Overview</p>
      </div>

      <AdminStatsGrid stats={stats} fallbackAppCount={fallbackAppCount} />
    </div>
  );
};

export default AdminDashboardOverview;
