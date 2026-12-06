import React from 'react';
import './Layout.css';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className={`toast-container ${toast.type || 'success'}`} role="status" aria-live="polite">
      <div className="toast-content">
        <span className="toast-icon" aria-hidden="true">
          {toast.type === 'error' ? '!' : '✓'}
        </span>
        <span className="toast-message">{toast.message}</span>
      </div>
      <button
        type="button"
        className="toast-close"
        onClick={onClose}
        aria-label="Cerrar notificación"
      >
        ×
      </button>
    </div>
  );
}
