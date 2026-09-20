import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllUsersApi, deleteUserApi, registerApi } from '../api';

import SuperAdminDashboardOverview from '../components/superadmin/SuperAdminDashboardOverview';
import SuperAdminCreateUserModal from '../components/superadmin/SuperAdminCreateUserModal';
import SuperAdminUsersTable from '../components/superadmin/SuperAdminUsersTable';
import SuperAdminAuditLogsTable from '../components/superadmin/SuperAdminAuditLogsTable';

const SuperAdmin = () => {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'dashboard';

  const [users, setUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    password: '',
    role: 'ADMIN',
  });
  const [createError, setCreateError] = useState('');

  const fetchUsers = async () => {
    try {
      const data = await getAllUsersApi();
      setUsers(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteUser = async (id, username) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"?`)) return;
    try {
      await deleteUserApi(id);
      alert(`User "${username}" deleted successfully.`);
      fetchUsers();
    } catch (e) {
      alert('Failed to delete user.');
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setCreateError('');
    if (!newUser.username.trim() || !newUser.email.trim() || !newUser.password) {
      setCreateError('All fields are required.');
      return;
    }

    try {
      await registerApi({
        username: newUser.username.trim(),
        email: newUser.email.trim(),
        password: newUser.password,
        role: newUser.role,
      });
      alert(`User "${newUser.username}" created successfully with role ${newUser.role}`);
      setShowAddModal(false);
      setNewUser({ username: '', email: '', password: '', role: 'ADMIN' });
      fetchUsers();
    } catch (err) {
      let msg = 'Failed to create user.';
      if (err.response && err.response.data) {
        msg = typeof err.response.data === 'string' ? err.response.data : err.response.data.message || msg;
      }
      setCreateError(msg);
    }
  };

  const handleNewUserChange = (field, value) => {
    setNewUser((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="page-container super-admin-page">
      {/* DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <SuperAdminDashboardOverview users={users} />
      )}

      {/* USER MANAGEMENT TAB */}
      {activeTab === 'users' && (
        <div>
          <div className="flex-between mb-3">
            <h2 className="page-title mb-0">User Account Governance</h2>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              + Create New User Account
            </button>
          </div>

          <SuperAdminCreateUserModal
            isOpen={showAddModal}
            newUser={newUser}
            createError={createError}
            showPassword={showPassword}
            onUserChange={handleNewUserChange}
            onTogglePassword={() => setShowPassword(!showPassword)}
            onClose={() => setShowAddModal(false)}
            onSubmit={handleCreateUser}
          />

          <SuperAdminUsersTable
            users={users}
            onDeleteUser={handleDeleteUser}
          />
        </div>
      )}

      {/* AUDIT LOGS TAB */}
      {activeTab === 'audit' && (
        <SuperAdminAuditLogsTable />
      )}
    </div>
  );
};

export default SuperAdmin;
