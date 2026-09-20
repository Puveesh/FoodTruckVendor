import React from 'react';

const AdminVendorsTable = ({ vendors }) => {
  return (
    <div>
      <h2 className="page-title mb-3">Registered Vendors Directory</h2>
      <div className="card p-0">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Cuisine Specialties</th>
                <th>Operating Region</th>
                <th>Menu Highlights</th>
                <th>Phone Number</th>
              </tr>
            </thead>
            <tbody>
              {vendors.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center p-3 text-muted">
                    No vendors found.
                  </td>
                </tr>
              ) : (
                vendors.map((v) => (
                  <tr key={v.id}>
                    <td>#{v.id}</td>
                    <td className="font-bold">{v.name}</td>
                    <td>{v.cuisineSpecialties}</td>
                    <td>{v.operatingRegion}</td>
                    <td>{v.menuHighlights}</td>
                    <td>{v.phoneNumber}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminVendorsTable;
