export default function Modal({ open, onClose, title, children, onSave, saveLabel = "Save" }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-lg p-6 shadow-lg w-96">
        <h2 className="text-lg font-bold mb-4">{title}</h2>
        {children}
        <div className="mt-4 text-right">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded mr-2">Cancel</button>
          <button onClick={onSave} className="px-4 py-2 bg-blue-600 text-white rounded">{saveLabel}</button>
        </div>
      </div>
    </div>
  );
}



