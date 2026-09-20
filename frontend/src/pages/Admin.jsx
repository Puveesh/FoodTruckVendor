import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  getDashboardStatsApi,
  getAllApplicationsApi,
  getAllVendorsApi,
  getAllUsersApi,
  updateApplicationApi,
  getSummaryReportApi,
  getStatusReportApi,
} from '../api';

import AdminAssignModal from '../components/admin/AdminAssignModal';
import AdminDashboardOverview from '../components/admin/AdminDashboardOverview';
import AdminApplicationsTable from '../components/admin/AdminApplicationsTable';
import AdminVendorsTable from '../components/admin/AdminVendorsTable';
import AdminReportsSection from '../components/admin/AdminReportsSection';

const Admin = () => {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'dashboard';

  const [stats, setStats] = useState(null);
  const [applications, setApplications] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [users, setUsers] = useState([]);
  const [summaryReport, setSummaryReport] = useState(null);
  const [statusReport, setStatusReport] = useState(null);

  // Assignment Modal
  const [selectedApp, setSelectedApp] = useState(null);
  const [assignType, setAssignType] = useState(''); // 'reviewer' or 'inspector'
  const [selectedUserId, setSelectedUserId] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const fetchAdminData = async () => {
    try {
      const [st, apps, vList, uList, sumRep, statRep] = await Promise.all([
        getDashboardStatsApi().catch(() => null),
        getAllApplicationsApi().catch(() => []),
        getAllVendorsApi().catch(() => []),
        getAllUsersApi().catch(() => []),
        getSummaryReportApi().catch(() => null),
        getStatusReportApi().catch(() => null),
      ]);
      setStats(st);
      setApplications(Array.isArray(apps) ? apps : []);
      setVendors(Array.isArray(vList) ? vList : []);
      setUsers(Array.isArray(uList) ? uList : []);
      setSummaryReport(sumRep);
      setStatusReport(statRep);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const openAssignModal = (app, type) => {
    setSelectedApp(app);
    setAssignType(type);
    setSelectedUserId(type === 'reviewer' ? app.reviewer?.id || '' : app.inspector?.id || '');
    setModalOpen(true);
  };

  const handleSaveAssignment = async () => {
    if (!selectedApp) return;
    try {
      const assignedUser = users.find((u) => u.id === parseInt(selectedUserId, 10));
      const payload = {
        ...selectedApp,
        reviewer: assignType === 'reviewer' ? assignedUser || selectedApp.reviewer : selectedApp.reviewer,
        inspector: assignType === 'inspector' ? assignedUser || selectedApp.inspector : selectedApp.inspector,
      };
      await updateApplicationApi(selectedApp.id, payload);
      setModalOpen(false);
      fetchAdminData();
    } catch (e) {
      alert('Failed to update assignment.');
    }
  };

  const reviewers = users.filter(
    (u) => (u.role || '').toUpperCase().includes('REVIEWER') || (u.role || '').toUpperCase().includes('ADMIN')
  );
  const inspectors = users.filter(
    (u) => (u.role || '').toUpperCase().includes('INSPECTOR') || (u.role || '').toUpperCase().includes('ADMIN')
  );

  return (
    <div className="page-container admin-page">
      {/* Assignment Modal */}
      <AdminAssignModal
        isOpen={modalOpen}
        assignType={assignType}
        selectedApp={selectedApp}
        selectedUserId={selectedUserId}
        reviewers={reviewers}
        inspectors={inspectors}
        onSelectUserId={setSelectedUserId}
        onClose={() => setModalOpen(false)}
        onConfirm={handleSaveAssignment}
      />

      {/* DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <AdminDashboardOverview stats={stats} fallbackAppCount={applications.length} />
      )}

      {/* APPLICATIONS TAB */}
      {activeTab === 'applications' && (
        <AdminApplicationsTable
          applications={applications}
          onOpenAssignModal={openAssignModal}
        />
      )}

      {/* VENDORS TAB */}
      {activeTab === 'vendors' && (
        <AdminVendorsTable vendors={vendors} />
      )}

      {/* REPORTS TAB */}
      {activeTab === 'reports' && (
        <AdminReportsSection
          summaryReport={summaryReport}
          statusReport={statusReport}
        />
      )}
    </div>
  );
};

export default Admin;
