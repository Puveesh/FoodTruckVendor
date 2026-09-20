import React from 'react';

const StatusBadge = ({ status }) => {
  const getBadgeClass = (str) => {
    if (!str) return 'badge-secondary';
    const s = str.toUpperCase();
    if (s.includes('APPROV') || s.includes('PASS') || s.includes('VERIF')) {
      return 'badge-success';
    }
    if (s.includes('REJECT') || s.includes('FAIL')) {
      return 'badge-danger';
    }
    if (s.includes('REVIEW') || s.includes('UNDER') || s.includes('INSPECT')) {
      return 'badge-warning';
    }
    return 'badge-primary';
  };

  return (
    <span className={`status-badge ${getBadgeClass(status)}`}>
      {status || 'PENDING'}
    </span>
  );
};

export default StatusBadge;
