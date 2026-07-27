import React from 'react';
import { FiEye, FiEdit2, FiTrash2, FiCpu } from 'react-icons/fi';

const LeadRow = ({ lead, onView, onEdit, onDelete, onGenerateFollowUp }) => {
  const statusStyles = {
    New: 'bg-blue-50 text-blue-700 border-blue-100',
    Contacted: 'bg-amber-50 text-amber-700 border-amber-100',
    Qualified: 'bg-purple-50 text-purple-700 border-purple-100',
    Closed: 'bg-green-50 text-green-700 border-green-100',
  };

  const currentStatusStyle = statusStyles[lead.status] || statusStyles.New;

  // Format date helper
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors border-b border-gray-100 dark:border-gray-800">
      {/* Name */}
      <td className="whitespace-nowrap px-6 py-4.5 text-sm font-semibold text-gray-900 dark:text-white">
        {lead.name}
      </td>
      {/* Company */}
      <td className="whitespace-nowrap px-6 py-4.5 text-sm text-gray-500 dark:text-gray-400 font-medium">
        {lead.company}
      </td>
      {/* Email */}
      <td className="whitespace-nowrap px-6 py-4.5 text-sm text-gray-500 dark:text-gray-450">
        {lead.email}
      </td>
      {/* Phone */}
      <td className="whitespace-nowrap px-6 py-4.5 text-sm text-gray-500 dark:text-gray-450 font-mono text-xs">
        {lead.phone}
      </td>
      {/* Source */}
      <td className="whitespace-nowrap px-6 py-4.5 text-sm text-gray-550 dark:text-gray-350">
        {lead.source}
      </td>
      {/* Status */}
      <td className="whitespace-nowrap px-6 py-4.5 text-sm">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${currentStatusStyle}`}>
          {lead.status}
        </span>
      </td>
      {/* Created Date */}
      <td className="whitespace-nowrap px-6 py-4.5 text-sm text-gray-400 dark:text-gray-500 font-medium">
        {formatDate(lead.createdAt)}
      </td>
      {/* Actions */}
      <td className="whitespace-nowrap px-6 py-4.5 text-sm text-right font-medium">
        <div className="flex items-center justify-end space-x-2.5">
          <button
            onClick={() => onGenerateFollowUp(lead)}
            className="text-gray-400 dark:text-gray-500 hover:text-indigo-650 dark:hover:text-indigo-400 rounded-lg p-1 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition"
            title="Generate AI Follow-up"
          >
            <FiCpu className="text-lg" />
          </button>
          <button
            onClick={() => onView(lead)}
            className="text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg p-1 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition"
            title="View Details"
          >
            <FiEye className="text-lg" />
          </button>
          <button
            onClick={() => onEdit(lead)}
            className="text-gray-400 dark:text-gray-500 hover:text-amber-600 dark:hover:text-amber-400 rounded-lg p-1 hover:bg-amber-50 dark:hover:bg-amber-950/40 transition"
            title="Edit Lead"
          >
            <FiEdit2 className="text-lg" />
          </button>
          <button
            onClick={() => onDelete(lead)}
            className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 rounded-lg p-1 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
            title="Delete Lead"
          >
            <FiTrash2 className="text-lg" />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default LeadRow;
