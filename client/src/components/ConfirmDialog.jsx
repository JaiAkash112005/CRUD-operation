import React from 'react';

const ConfirmDialog = ({ message, onConfirm, onCancel }) => {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="confirm-dialog">
        <div className="confirm-header">
          <div className="confirm-icon">⚠️</div>
          <h3 className="confirm-title">Confirm Delete</h3>
          <p className="confirm-message">{message}</p>
        </div>
        <div className="confirm-footer">
          <button
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="btn btn-danger"
            onClick={onConfirm}
          >
            <span>🗑️</span>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;