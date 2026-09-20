import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VendorApplicationForm from './vendor/VendorApplicationForm';
import { addVendorApi } from '../api';
import './ApplyForm.css';

const ApplyForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    cuisineSpecialties: '',
    operatingRegion: 'Chennai',
    menuHighlights: '',
    phoneNumber: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Vendor / Food Truck name is required.';
    if (!formData.cuisineSpecialties.trim()) errors.cuisineSpecialties = 'Cuisine specialties are required.';
    if (!formData.operatingRegion.trim()) errors.operatingRegion = 'Operating region is required.';
    if (!formData.phoneNumber.trim()) {
      errors.phoneNumber = 'Phone number is required.';
    } else if (!/^[0-9]{10}$/.test(formData.phoneNumber.trim())) {
      errors.phoneNumber = 'Phone number must be a valid 10-digit number.';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSubmitting(true);
    setApiError('');
    try {
      const response = await addVendorApi(formData);
      localStorage.setItem('vendorProfile', JSON.stringify(response));
      navigate('/vendor-details');
    } catch (err) {
      setApiError(err.message || 'Failed to submit application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container apply-page">
      <VendorApplicationForm
        formData={formData}
        formErrors={formErrors}
        apiError={apiError}
        submitting={submitting}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        onBack={() => navigate(-1)}
      />
    </div>
  );
};

export default ApplyForm;
