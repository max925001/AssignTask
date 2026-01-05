import Button from './Button.jsx';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
      <div className="bg-(--bg-primary) rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-(--text-primary)">{title}</h2>
        {children}
        <div className="mt-6 flex justify-end">
          <Button onClick={onClose} variant="danger">Cancel</Button>
        </div>
      </div>
    </div>
  );
};

export default Modal;