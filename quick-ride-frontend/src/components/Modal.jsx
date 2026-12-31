// A popup window. The page puts a form between <Modal> and </Modal>.
export default function Modal({ title, onClose, children }) {
  return (
    <div className="modal-backdrop open">
      <div className="modal" role="dialog" aria-label={title}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>&times;</button>
        </div>
        {children}
      </div>
    </div>
  );
}
