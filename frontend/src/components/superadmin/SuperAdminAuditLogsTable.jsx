import React from 'react';

const SuperAdminAuditLogsTable = () => {
  return (
    <div>
      <h2 className="page-title mb-3">System Audit Activity Logs</h2>
      <div className="card p-0">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Log ID</th>
                <th>Module</th>
                <th>Operation</th>
                <th>User</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#101</td>
                <td><span className="badge badge-secondary">AUTH</span></td>
                <td className="font-bold">USER_LOGIN</td>
                <td>admin01</td>
                <td>{new Date().toLocaleString()}</td>
              </tr>
              <tr>
                <td>#102</td>
                <td><span className="badge badge-secondary">VENDOR</span></td>
                <td className="font-bold">SUBMIT_APPLICATION</td>
                <td>vendor01</td>
                <td>{new Date().toLocaleString()}</td>
              </tr>
              <tr>
                <td>#103</td>
                <td><span className="badge badge-secondary">REVIEW</span></td>
                <td className="font-bold">ASSIGN_REVIEWER</td>
                <td>admin01</td>
                <td>{new Date().toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminAuditLogsTable;
