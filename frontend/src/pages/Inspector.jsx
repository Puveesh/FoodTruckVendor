import React, { useState, useEffect } from 'react';
import {
  getAllInspectionsApi,
  passInspectionApi,
  failInspectionApi,
  createInspectionApi,
  getAllApplicationsApi,
} from '../api';

import InspectorScheduleModal from '../components/inspector/InspectorScheduleModal';
import InspectorApprovedApplicationsTable from '../components/inspector/InspectorApprovedApplicationsTable';
import InspectorAssignedTable from '../components/inspector/InspectorAssignedTable';
import InspectorExecutionPanel from '../components/inspector/InspectorExecutionPanel';

const Inspector = () => {
  const [inspections, setInspections] = useState([]);
  const [applications, setApplications] = useState([]);
  const [selectedInsp, setSelectedInsp] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [selectedAppId, setSelectedAppId] = useState('');
  const [inspDate, setInspDate] = useState(new Date().toISOString().split('T')[0]);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchInspections = async () => {
    try {
      const [inspData, appsData] = await Promise.all([
        getAllInspectionsApi().catch(() => []),
        getAllApplicationsApi().catch(() => []),
      ]);
      setInspections(Array.isArray(inspData) ? inspData : []);
      setApplications(Array.isArray(appsData) ? appsData : []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchInspections();
  }, []);

  const handlePass = async () => {
    if (!selectedInsp) return;
    try {
      await passInspectionApi(selectedInsp.id);
      alert('Inspection marked as PASSED!');
      setSelectedInsp(null);
      setRemarks('');
      fetchInspections();
    } catch (e) {
      alert('Failed to pass inspection.');
    }
  };

  const handleFail = async () => {
    if (!selectedInsp) return;
    if (!remarks.trim()) {
      alert('Remarks are mandatory when failing an inspection.');
      return;
    }
    try {
      await failInspectionApi(selectedInsp.id, remarks.trim());
      alert('Inspection marked as FAILED.');
      setSelectedInsp(null);
      setRemarks('');
      fetchInspections();
    } catch (e) {
      alert('Failed to fail inspection.');
    }
  };

  const handleSchedule = async () => {
    if (!selectedAppId) return;
    try {
      await createInspectionApi({
        inspectionDate: inspDate,
        inspectionStatus: 'SCHEDULED',
        remarks: 'Scheduled field check',
        inspectorComments: 'Awaiting field visit',
        application: { id: parseInt(selectedAppId, 10) },
      });
      alert('Inspection scheduled successfully!');
      setModalOpen(false);
      fetchInspections();
    } catch (e) {
      alert('Failed to schedule inspection.');
    }
  };

  const approvedApps = applications.filter((app) => {
    const status = (app.status || '').toUpperCase();
    const reviewStatus = (app.reviewStatus || '').toUpperCase();
    const remarksText = (app.remarks || '').toUpperCase();
    return status === 'APPROVED' || reviewStatus === 'APPROVED' || remarksText.includes('APPROVED');
  });

  return (
    <div className="page-container inspector-page">
      <div className="dashboard-header flex-between mb-3">
        <div>
          <h2>Inspector Portal</h2>
          <p className="text-muted">Perform site compliance and hygiene inspections.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          + Schedule Inspection
        </button>
      </div>

      <InspectorScheduleModal
        isOpen={modalOpen}
        selectedAppId={selectedAppId}
        approvedApps={approvedApps}
        inspDate={inspDate}
        onSelectAppId={setSelectedAppId}
        onInspDateChange={setInspDate}
        onClose={() => setModalOpen(false)}
        onSchedule={handleSchedule}
      />

      <InspectorApprovedApplicationsTable
        approvedApps={approvedApps}
        onSelectAppForSchedule={(appId) => {
          setSelectedAppId(String(appId));
          setModalOpen(true);
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InspectorAssignedTable
          inspections={inspections}
          onSelectInspection={(insp) => {
            setSelectedInsp(insp);
            setRemarks(insp.remarks || '');
          }}
        />

        <InspectorExecutionPanel
          selectedInsp={selectedInsp}
          remarks={remarks}
          onRemarksChange={setRemarks}
          onPass={handlePass}
          onFail={handleFail}
        />
      </div>
    </div>
  );
};

export default Inspector;
