import React from 'react';

export const DocumentUploadForm = ({
  docType,
  docFileName,
  uploadingDoc,
  onDocTypeChange,
  onDocFileNameChange,
  onSubmit,
}) => {
  return (
    <div className="card mb-4">
      <h3 className="card-title mb-2">Upload Document</h3>
      <form onSubmit={onSubmit} className="flex gap-2">
        <select
          className="form-control"
          value={docType}
          onChange={(e) => onDocTypeChange(e.target.value)}
        >
          <option value="Business License">Business License</option>
          <option value="Food Safety Certificate">Food Safety Certificate</option>
          <option value="Vehicle Registration">Vehicle Registration</option>
          <option value="Insurance Papers">Insurance Papers</option>
        </select>
        <input
          type="text"
          className="form-control"
          placeholder="File name (e.g. license.pdf)"
          value={docFileName}
          onChange={(e) => onDocFileNameChange(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary" disabled={uploadingDoc}>
          {uploadingDoc ? 'Uploading...' : 'Upload'}
        </button>
      </form>
    </div>
  );
};

export const DocumentsTable = ({ documents }) => {
  return (
    <div className="card p-0">
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>File Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {documents.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center p-3 text-muted">
                  No documents uploaded.
                </td>
              </tr>
            ) : (
              documents.map((d) => (
                <tr key={d.id}>
                  <td>{d.documentType}</td>
                  <td>{d.fileName}</td>
                  <td>
                    <span className="badge badge-secondary">
                      {d.verificationStatus || 'PENDING'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const VendorDocumentsSection = ({
  docType,
  docFileName,
  uploadingDoc,
  documents,
  onDocTypeChange,
  onDocFileNameChange,
  onUploadSubmit,
}) => {
  return (
    <div>
      <h2 className="page-title mb-3">Document Management</h2>
      <DocumentUploadForm
        docType={docType}
        docFileName={docFileName}
        uploadingDoc={uploadingDoc}
        onDocTypeChange={onDocTypeChange}
        onDocFileNameChange={onDocFileNameChange}
        onSubmit={onUploadSubmit}
      />
      <DocumentsTable documents={documents} />
    </div>
  );
};

export default VendorDocumentsSection;
