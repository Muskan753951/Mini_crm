import React from 'react';
import { FiUsers, FiPlus } from 'react-icons/fi';

const EmptyState = ({ onAddLead }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-4 animate-bounce">
        <FiUsers className="text-2xl" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">No Leads Found</h3>
      <p className="text-sm text-gray-500 max-w-sm mx-auto mb-6">
        Get started by creating your first client lead. Track contact information, pipeline stages, and follow-up activities.
      </p>
      <button
        onClick={onAddLead}
        className="inline-flex items-center space-x-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10 transition"
      >
        <FiPlus className="text-base" />
        <span>Add Lead</span>
      </button>
    </div>
  );
};

export default EmptyState;
