import React from 'react';
import { FiAlertTriangle, FiX } from 'react-icons/fi';

const DeleteConfirmation = ({ isOpen, onClose, onConfirm, leadName, isDeleting = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl border border-gray-100 dark:border-gray-800 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg p-1 transition"
          disabled={isDeleting}
        >
          <FiX className="text-xl" />
        </button>

        {/* Warning Icon & Header */}
        <div className="flex flex-col items-center text-center mt-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 mb-4">
            <FiAlertTriangle className="text-2xl" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Delete Lead</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
            Are you sure you want to delete lead <span className="font-semibold text-gray-800 dark:text-gray-200">"{leadName}"</span>? This action cannot be undone.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-200 dark:border-gray-800 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-500 shadow-md shadow-red-600/10 transition flex items-center justify-center"
            disabled={isDeleting}
          >
            {isDeleting ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            ) : (
              'Delete'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
