import React from 'react';

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

const HomeFeatures = () => {
  return (
    <div className="features-grid">
      <FeatureCard
        icon="📋"
        title="Easy Licensing Application"
        description="Vendors can submit licensing details, operating region, and menu highlights quickly."
      />
      <FeatureCard
        icon="🔍"
        title="Document Verification"
        description="Reviewers inspect business licenses, health certificates, and vehicle permits online."
      />
      <FeatureCard
        icon="✅"
        title="Field Inspection"
        description="Inspectors conduct food safety evaluations and log inspection results in real time."
      />
    </div>
  );
};

export default HomeFeatures;
