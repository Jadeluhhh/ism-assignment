import '../styles/Modal.css';

export default function Modal({ isOpen, title, children, onClose, onConfirm, confirmText = 'Confirm' }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          {onConfirm && <button className="btn-primary" onClick={onConfirm}>{confirmText}</button>}
        </div>
      </div>
    </div>
  );
}
