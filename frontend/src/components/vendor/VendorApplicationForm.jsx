import React from 'react';

const VendorApplicationForm = ({
  formData,
  formErrors,
  apiError,
  submitting,
  onInputChange,
  onSubmit,
  onBack,
}) => {
  return (
    <div className="card max-w-2xl mx-auto">
      <h2 className="form-title">Food Truck Vendor Application</h2>
      <p className="text-muted mb-4">Fill in the details below to apply for a food truck vendor license.</p>

      {apiError && <div className="alert alert-danger">{apiError}</div>}

      <form onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
            value={formData.name}
            onChange={onInputChange}
            placeholder="Enter Food Truck / Vendor Name"
            disabled={submitting}
          />
          {formErrors.name && <div className="invalid-feedback">{formErrors.name}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="cuisineSpecialties">Cuisine Specialties</label>
          <input
            type="text"
            id="cuisineSpecialties"
            name="cuisineSpecialties"
            className={`form-control ${formErrors.cuisineSpecialties ? 'is-invalid' : ''}`}
            value={formData.cuisineSpecialties}
            onChange={onInputChange}
            placeholder="e.g. Chinese, Street Food"
            disabled={submitting}
          />
          {formErrors.cuisineSpecialties && (
            <div className="invalid-feedback">{formErrors.cuisineSpecialties}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="operatingRegion">Operating Region</label>
          <select
            id="operatingRegion"
            name="operatingRegion"
            className={`form-control ${formErrors.operatingRegion ? 'is-invalid' : ''}`}
            value={formData.operatingRegion}
            onChange={onInputChange}
            disabled={submitting}
          >
            <option value="Chennai">Chennai</option>
            <option value="Bangalore">Bangalore</option>
          </select>
          {formErrors.operatingRegion && (
            <div className="invalid-feedback">{formErrors.operatingRegion}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="menuHighlights">Menu Highlights</label>
          <input
            type="text"
            id="menuHighlights"
            name="menuHighlights"
            className={`form-control ${formErrors.menuHighlights ? 'is-invalid' : ''}`}
            value={formData.menuHighlights}
            onChange={onInputChange}
            placeholder="e.g. Chicken Shawarma, Special Roll"
            disabled={submitting}
          />
          {formErrors.menuHighlights && (
            <div className="invalid-feedback">{formErrors.menuHighlights}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            className={`form-control ${formErrors.phoneNumber ? 'is-invalid' : ''}`}
            value={formData.phoneNumber}
            onChange={onInputChange}
            placeholder="10-digit phone number"
            disabled={submitting}
          />
          {formErrors.phoneNumber && (
            <div className="invalid-feedback">{formErrors.phoneNumber}</div>
          )}
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onBack}
            disabled={submitting}
          >
            Back
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Submit Application' : 'Submit Application'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default VendorApplicationForm;
