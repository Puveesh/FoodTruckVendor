import React, { useState, useEffect, useCallback } from 'react';
import VendorApplicationsTable from './vendor/VendorApplicationsTable';
import { getMyApplicationsApi, getAllVendorsApi } from '../api';
import './DisplayFoodTruck.css';

const DisplayFoodTruck = () => {
  const [applications, setApplications] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const savedVendor = (() => {
    try {
      const stored = localStorage.getItem('vendorProfile');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  })();

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [apps, vList] = await Promise.all([
        getMyApplicationsApi().catch(() => []),
        getAllVendorsApi().catch(() => []),
      ]);
      setApplications(Array.isArray(apps) ? apps : []);
      setVendors(Array.isArray(vList) ? vList : []);
    } catch (err) {
      console.error('Failed to load food truck data', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const vendorMap = {};
  vendors.forEach((v) => {
    if (v && v.id) vendorMap[v.id] = v;
    if (v && v.name) vendorMap[v.name] = v;
  });

  return (
    <div className="page-container display-food-truck-page">
      <VendorApplicationsTable
        applications={applications}
        loading={loading}
        vendorMap={vendorMap}
        savedVendor={savedVendor}
        fallbackFormData={null}
      />
    </div>
  );
};

export default DisplayFoodTruck;
