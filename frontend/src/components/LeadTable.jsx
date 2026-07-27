import React from 'react';
import LeadRow from './LeadRow.jsx';

const LeadTable = ({ leads = [], loading = false, onView, onEdit, onDelete, onGenerateFollowUp }) => {
  // Renders animated loading skeleton rows
  const renderSkeletons = () => {
    return Array.from({ length: 5 }).map((_, i) => (
      <tr key={i} className="animate-pulse border-b border-gray-100">
        <td className="px-6 py-4.5"><div className="h-4 w-28 rounded bg-gray-200"></div></td>
        <td className="px-6 py-4.5"><div className="h-4 w-20 rounded bg-gray-200"></div></td>
        <td className="px-6 py-4.5"><div className="h-4 w-36 rounded bg-gray-200"></div></td>
        <td className="px-6 py-4.5"><div className="h-4 w-24 rounded bg-gray-200"></div></td>
        <td className="px-6 py-4.5"><div className="h-4 w-16 rounded bg-gray-200"></div></td>
        <td className="px-6 py-4.5"><div className="h-5 w-16 rounded-full bg-gray-200"></div></td>
        <td className="px-6 py-4.5"><div className="h-4 w-20 rounded bg-gray-200"></div></td>
        <td className="px-6 py-4.5 text-right"><div className="h-8 w-24 rounded bg-gray-200 ml-auto"></div></td>
      </tr>
    ));
  };

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      <table className="w-full min-w-max table-auto text-left border-collapse">
        <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          <tr>
            <th className="px-6 py-4">Name</th>
            <th className="px-6 py-4">Company</th>
            <th className="px-6 py-4">Email</th>
            <th className="px-6 py-4">Phone</th>
            <th className="px-6 py-4">Source</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Created Date</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {loading ? (
            renderSkeletons()
          ) : (
            leads.map((lead) => (
              <LeadRow
                key={lead._id}
                lead={lead}
                onView={onView}
                onEdit={onEdit}
                onDelete={onDelete}
                onGenerateFollowUp={onGenerateFollowUp}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeadTable;
