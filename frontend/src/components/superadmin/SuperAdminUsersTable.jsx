import React from 'react';
import { formatRole } from '../../api';

const SuperAdminUsersTable = ({ users, onDeleteUser }) => {
  return (
    <div className="card p-0">
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center p-3 text-muted">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id}>
                  <td>#{u.id}</td>
                  <td className="font-bold">{u.username}</td>
                  <td>{u.email || 'N/A'}</td>
                  <td>
                    <span className="badge badge-primary">{formatRole(u.role)}</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => onDeleteUser(u.id, u.username)}
                    >
                      Delete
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

export default SuperAdminUsersTable;
