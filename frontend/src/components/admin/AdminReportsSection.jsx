import React from 'react';

export const AdminSummaryReportCard = ({ summaryReport }) => {
  return (
    <div className="card">
      <h3>System Summary Report</h3>
      {summaryReport ? (
        <ul className="mt-3">
          {Object.entries(summaryReport).map(([k, v]) => (
            <li key={k} className="flex-between py-1 border-b">
              <span>{k}</span> <strong>{v}</strong>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted mt-2">No data.</p>
      )}
    </div>
  );
};

export const AdminStatusReportCard = ({ statusReport }) => {
  return (
    <div className="card">
      <h3>Application Status Distribution</h3>
      {statusReport ? (
        <ul className="mt-3">
          {Object.entries(statusReport).map(([k, v]) => (
            <li key={k} className="flex-between py-1 border-b">
              <span>{k}</span> <strong>{v}</strong>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted mt-2">No data.</p>
      )}
    </div>
  );
};

const AdminReportsSection = ({ summaryReport, statusReport }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <AdminSummaryReportCard summaryReport={summaryReport} />
      <AdminStatusReportCard statusReport={statusReport} />
    </div>
  );
};

export default AdminReportsSection;
