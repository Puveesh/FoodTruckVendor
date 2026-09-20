import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  getMyApplicationsApi,
  getApplicationByIdApi,
  addVendorApi,
  getAllVendorsApi,
  uploadDocumentApi,
  getAllDocumentsApi,
  getAllNotificationsApi,
  markNotificationAsReadApi,
} from '../api';

import VendorSuccessModal from '../components/vendor/VendorSuccessModal';
import VendorApplicationForm from '../components/vendor/VendorApplicationForm';
import VendorApplicationsTable from '../components/vendor/VendorApplicationsTable';
import VendorDashboardOverview from '../components/vendor/VendorDashboardOverview';
import VendorProfileCard from '../components/vendor/VendorProfileCard';
import VendorDocumentsSection from '../components/vendor/VendorDocumentsSection';
import VendorLicensePermit from '../components/vendor/VendorLicensePermit';
import VendorNotificationsList from '../components/vendor/VendorNotificationsList';

const Vendor = ({ mode }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const activeTab = mode === 'apply'
    ? 'apply'
    : mode === 'vendor-details'
    ? 'applications'
    : searchParams.get('tab') || 'dashboard';

  const [applications, setApplications] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  // Local storage cache for submitted vendor profile details
  const [savedVendor, setSavedVendor] = useState(() => {
    try {
      const stored = localStorage.getItem('vendorProfile');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  const [profileVendor, setProfileVendor] = useState(savedVendor);

  // Fresh Form State for New Food Truck Application
  const [formData, setFormData] = useState({
    name: '',
    cuisineSpecialties: '',
    operatingRegion: 'Chennai',
    menuHighlights: '',
    phoneNumber: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Document Form State
  const [docType, setDocType] = useState('Business License');
  const [docFileName, setDocFileName] = useState('');
  const [uploadingDoc, setUploadingDoc] = useState(false);

  const fetchVendorData = useCallback(async () => {
    setLoading(true);
    setApiError('');
    try {
      const [rawApps, vList, docs, notifs] = await Promise.all([
        getMyApplicationsApi().catch(() => []),
        getAllVendorsApi().catch(() => []),
        getAllDocumentsApi().catch(() => []),
        getAllNotificationsApi().catch(() => []),
      ]);

      // Enhance application DTOs by fetching full Application entities containing the vendor object
      const apps = await Promise.all(
        (Array.isArray(rawApps) ? rawApps : []).map(async (a) => {
          if (!a || !a.id) return a;
          try {
            const fullApp = await getApplicationByIdApi(a.id);
            return {
              ...a,
              vendor: fullApp?.vendor || a.vendor,
              name: a.name || a.vendorName || fullApp?.vendor?.name,
              cuisineSpecialties: a.cuisineSpecialties || fullApp?.vendor?.cuisineSpecialties || a.vendor?.cuisineSpecialties,
              operatingRegion: a.operatingRegion || fullApp?.vendor?.operatingRegion || a.vendor?.operatingRegion,
              menuHighlights: a.menuHighlights || fullApp?.vendor?.menuHighlights || a.vendor?.menuHighlights,
              phoneNumber: a.phoneNumber || fullApp?.vendor?.phoneNumber || a.vendor?.phoneNumber,
            };
          } catch (err) {
            return a;
          }
        })
      );

      setApplications(apps);
      setVendors(Array.isArray(vList) ? vList : []);
      setDocuments(Array.isArray(docs) ? docs : []);
      setNotifications(Array.isArray(notifs) ? notifs : []);

      // Store active vendor profile for Profile tab display
      const activeV = (apps.length > 0 && apps[0].vendor)
        ? apps[0].vendor
        : (Array.isArray(vList) && vList.length > 0)
        ? vList[vList.length - 1]
        : savedVendor;

      if (activeV) {
        setProfileVendor(activeV);
      }
    } catch (err) {
      setApiError('Failed to sync vendor data from server.');
    } finally {
      setLoading(false);
    }
  }, [savedVendor]);

  useEffect(() => {
    fetchVendorData();
  }, [fetchVendorData]);

  // Ensure application form starts completely fresh when navigating to Apply tab
  useEffect(() => {
    if (activeTab === 'apply') {
      setFormData({
        name: '',
        cuisineSpecialties: '',
        operatingRegion: 'Chennai',
        menuHighlights: '',
        phoneNumber: '',
      });
      setFormErrors({});
    }
  }, [activeTab]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setApiError('');
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.cuisineSpecialties.trim()) errors.cuisineSpecialties = 'Cuisine Specialties is required';
    if (!formData.operatingRegion.trim()) {
      errors.operatingRegion = 'Operating Region is required';
    } else {
      const r = formData.operatingRegion.trim().toLowerCase();
      if (r !== 'chennai' && r !== 'bangalore') {
        errors.operatingRegion = 'Operating region must be Chennai or Bangalore';
      }
    }
    if (!formData.menuHighlights.trim()) errors.menuHighlights = 'Menu Highlights is required';
    if (!formData.phoneNumber.trim()) {
      errors.phoneNumber = 'Phone Number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber.trim())) {
      errors.phoneNumber = 'Invalid phone number format';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        cuisineSpecialties: formData.cuisineSpecialties.trim(),
        operatingRegion: formData.operatingRegion.trim(),
        menuHighlights: formData.menuHighlights.trim(),
        phoneNumber: formData.phoneNumber.trim(),
      };

      const createdVendor = await addVendorApi(payload);
      if (createdVendor && typeof createdVendor === 'object') {
        setSavedVendor(createdVendor);
        setProfileVendor(createdVendor);
        try {
          localStorage.setItem('vendorProfile', JSON.stringify(createdVendor));
        } catch (e) {}
      }

      setFormData({
        name: '',
        cuisineSpecialties: '',
        operatingRegion: 'Chennai',
        menuHighlights: '',
        phoneNumber: '',
      });
      setFormErrors({});
      setShowSuccessModal(true);
      fetchVendorData();
    } catch (err) {
      let msg = 'Failed to submit application. Please check backend constraints.';
      if (err.response && err.response.data) {
        msg = typeof err.response.data === 'string' ? err.response.data : err.response.data.message || msg;
      }
      setApiError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDocumentUpload = async (e) => {
    e.preventDefault();
    if (!docFileName.trim()) return;
    setUploadingDoc(true);
    try {
      await uploadDocumentApi({
        documentType: docType,
        fileName: docFileName.trim(),
        filePath: `/uploads/${docFileName.trim()}`,
        verificationStatus: 'PENDING',
        verificationComments: 'Under review',
      });
      setDocFileName('');
      fetchVendorData();
    } catch (err) {
      alert('Failed to upload document.');
    } finally {
      setUploadingDoc(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    await markNotificationAsReadApi(id);
    fetchVendorData();
  };

  const vendorMap = {};
  vendors.forEach((v) => {
    if (v && v.id) vendorMap[v.id] = v;
    if (v && v.name) vendorMap[v.name] = v;
  });

  return (
    <div className="page-container vendor-page">
      {/* SUCCESS MODAL */}
      <VendorSuccessModal
        isOpen={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false);
          navigate('/vendor-details');
        }}
      />

      {/* RENDER NEW APPLICATION FORM (`/apply`) */}
      {activeTab === 'apply' && (
        <VendorApplicationForm
          formData={formData}
          formErrors={formErrors}
          apiError={apiError}
          submitting={submitting}
          onInputChange={handleInputChange}
          onSubmit={handleApplicationSubmit}
          onBack={() => navigate(-1)}
        />
      )}

      {/* RENDER SUBMITTED APPLICATIONS / VENDOR DETAILS (`/vendor-details` or `/vendor?tab=applications`) */}
      {activeTab === 'applications' && (
        <VendorApplicationsTable
          applications={applications}
          loading={loading}
          vendorMap={vendorMap}
          savedVendor={savedVendor}
          fallbackFormData={formData}
        />
      )}

      {/* RENDER VENDOR DASHBOARD OVERVIEW (`/vendor`) */}
      {activeTab === 'dashboard' && (
        <VendorDashboardOverview
          applications={applications}
          onApplyClick={() => navigate('/apply')}
        />
      )}

      {/* RENDER VENDOR PROFILE (`/vendor?tab=profile`) */}
      {activeTab === 'profile' && (
        <VendorProfileCard profileVendor={profileVendor} />
      )}

      {/* RENDER DOCUMENTS (`/vendor?tab=documents`) */}
      {activeTab === 'documents' && (
        <VendorDocumentsSection
          docType={docType}
          docFileName={docFileName}
          uploadingDoc={uploadingDoc}
          documents={documents}
          onDocTypeChange={setDocType}
          onDocFileNameChange={setDocFileName}
          onUploadSubmit={handleDocumentUpload}
        />
      )}

      {/* RENDER LICENSE & RENEWAL (`/vendor?tab=license`) */}
      {activeTab === 'license' && (
        <VendorLicensePermit onPrint={() => window.print()} />
      )}

      {/* RENDER NOTIFICATIONS (`/vendor?tab=notifications`) */}
      {activeTab === 'notifications' && (
        <VendorNotificationsList
          notifications={notifications}
          onMarkAsRead={handleMarkAsRead}
        />
      )}
    </div>
  );
};

export default Vendor;
