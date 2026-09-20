import React from 'react';

const VendorNotificationsList = ({ notifications, onMarkAsRead }) => {
  return (
    <div className="card max-w-2xl mx-auto">
      <h3 className="card-title mb-3">System Notifications</h3>
      {notifications.length === 0 ? (
        <p className="text-muted">No new notifications.</p>
      ) : (
        notifications.map((n) => (
          <div key={n.id} className="p-3 border-b flex-between">
            <div>
              <strong>{n.title || 'Alert'}</strong>
              <p className="text-sm text-muted">{n.message}</p>
            </div>
            {!n.isRead && (
              <button
                className="btn btn-sm btn-outline"
                onClick={() => onMarkAsRead(n.id)}
              >
                Mark Read
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default VendorNotificationsList;
