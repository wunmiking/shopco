export default function AdminModal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg shadow-xl animate-fadeIn">
        {children}

        <button
          onClick={onClose}
          className="mt-4 btn btn-outline w-full"
        >
          Close
        </button>
      </div>
    </div>
  );
}
