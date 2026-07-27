import React from 'react';
import { FiX } from 'react-icons/fi';
import LeadForm from './LeadForm.jsx';

const LeadModal = ({ isOpen, onClose, title, onSubmit, initialData = {}, isSubmitting = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl border border-gray-100 dark:border-gray-800 animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 mb-5">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition"
            disabled={isSubmitting}
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Lead Form */}
        <LeadForm
          onSubmit={(data) => {
            onSubmit(data);
          }}
          initialData={initialData}
          isSubmitting={isSubmitting}
          buttonText={Object.keys(initialData).length > 0 ? 'Update Lead' : 'Create Lead'}
        />
      </div>
    </div>
  );
};

export default LeadModal;
