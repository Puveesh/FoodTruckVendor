import React, { useState, useEffect } from 'react';
import { getAllApplicationsApi, updateApplicationApi } from '../api';

import ReviewerApplicationsTable from '../components/reviewer/ReviewerApplicationsTable';
import ReviewerDetailPanel from '../components/reviewer/ReviewerDetailPanel';

const Reviewer = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [comments, setComments] = useState('');

  const fetchApps = async () => {
    try {
      const data = await getAllApplicationsApi();
      setApplications(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const handleApprove = async () => {
    if (!selectedApp) return;
    try {
      const payload = {
        ...selectedApp,
        status: 'APPROVED',
        reviewStatus: 'APPROVED',
        remarks: comments.trim() || 'Approved by Reviewer',
      };
      await updateApplicationApi(selectedApp.id, payload);
      alert('Application APPROVED successfully!');
      setSelectedApp(null);
      setComments('');
      fetchApps();
    } catch (e) {
      alert('Failed to approve application.');
    }
  };

  const handleReject = async () => {
    if (!selectedApp) return;
    if (!comments.trim()) {
      alert('Comments are mandatory when rejecting an application.');
      return;
    }
    try {
      const payload = {
        ...selectedApp,
        status: 'REJECTED',
        reviewStatus: 'REJECTED',
        remarks: comments.trim(),
      };
      await updateApplicationApi(selectedApp.id, payload);
      alert('Application REJECTED.');
      setSelectedApp(null);
      setComments('');
      fetchApps();
    } catch (e) {
      alert('Failed to reject application.');
    }
  };

  return (
    <div className="page-container reviewer-page">
      <div className="dashboard-header mb-3">
        <h2>Reviewer Verification Portal</h2>
        <p className="text-muted">Review assigned food truck vendor license applications.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ReviewerApplicationsTable
          applications={applications}
          onSelectApp={(app) => {
            setSelectedApp(app);
            setComments(app.remarks || '');
          }}
        />

        <ReviewerDetailPanel
          selectedApp={selectedApp}
          comments={comments}
          onCommentsChange={setComments}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      </div>
    </div>
  );
};

export default Reviewer;
