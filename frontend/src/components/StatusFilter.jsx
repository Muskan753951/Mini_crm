import React from 'react';
import { FiFilter } from 'react-icons/fi';

const StatusFilter = ({ value, onChange }) => {
  const options = ['All', 'New', 'Contacted', 'Qualified', 'Closed'];

  return (
    <div className="relative flex items-center space-x-2">
      <FiFilter className="text-gray-400 text-base" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-2.5 pl-3 pr-8 text-sm text-gray-700 dark:text-gray-300 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors shadow-sm cursor-pointer"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default StatusFilter;
