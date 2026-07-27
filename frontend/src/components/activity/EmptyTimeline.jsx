import React from 'react';
import { FiActivity } from 'react-icons/fi';

const EmptyTimeline = () => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm max-w-4xl mx-auto">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-650 mb-4 animate-pulse">
        <FiActivity className="text-2xl" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">No Activity Yet</h3>
      <p className="text-sm text-gray-500 max-w-sm mx-auto">
        Your CRM timeline is clean. Action items (such as creating leads, updating status tags, deleting contacts, or generating AI follow-up emails) will register here.
      </p>
    </div>
  );
};

export default EmptyTimeline;
