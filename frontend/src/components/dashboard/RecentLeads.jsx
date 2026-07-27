import React from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiArrowRight, FiInbox } from 'react-icons/fi';
import LeadStatusBadge from './LeadStatusBadge';

const getRelativeTime = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;

  if (diffMs < 0) return 'just now';

  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
};

// Generates an attractive background color for initials
const getAvatarColor = (name = 'A') => {
  const charCode = name.charCodeAt(0) || 65;
  const colors = [
    'bg-indigo-500 text-indigo-100',
    'bg-emerald-500 text-emerald-100',
    'bg-sky-500 text-sky-100',
    'bg-amber-500 text-amber-100',
    'bg-rose-500 text-rose-100',
    'bg-teal-500 text-teal-100',
    'bg-purple-500 text-purple-100',
  ];
  return colors[charCode % colors.length];
};

const RecentLeads = ({ leads = [] }) => {
  const isEmpty = leads.length === 0;

  if (isEmpty) {
    return (
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm flex flex-col justify-between h-[385px] font-sans">
        <div className="flex items-center justify-between border-b border-gray-50 dark:border-gray-800/40 pb-3">
          <h3 className="text-base font-bold text-gray-800 dark:text-white flex items-center space-x-2">
            <FiUsers className="text-indigo-500" />
            <span>Recent Leads</span>
          </h3>
        </div>
        <div className="flex flex-col items-center justify-center flex-1 py-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30 mb-4 animate-pulse">
            <FiInbox className="text-xl" />
          </div>
          <h4 className="text-sm font-bold text-gray-800 dark:text-white mb-1">No recent leads found</h4>
          <p className="text-xs text-gray-400 dark:text-gray-500 text-center max-w-xs">
            Start expanding your pipeline by registering your clients in the Lead Management section.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm flex flex-col justify-between h-[385px] font-sans transition-all duration-300">
      <div>
        <div className="flex items-center justify-between border-b border-gray-50 dark:border-gray-800/40 pb-3 mb-4.5">
          <h3 className="text-base font-bold text-gray-800 dark:text-white flex items-center space-x-2">
            <FiUsers className="text-indigo-500" />
            <span>Recent Leads</span>
          </h3>
          <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">
            Latest 5
          </span>
        </div>

        <div className="space-y-3.5">
          {leads.map((lead) => (
            <div
              key={lead._id}
              className="flex items-center justify-between pb-3 border-b border-gray-50 dark:border-gray-800/40 last:border-b-0 last:pb-0"
            >
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className={`w-9.5 h-9.5 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 shadow-sm ${getAvatarColor(lead.name)}`}>
                  {lead.name?.charAt(0).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-gray-800 dark:text-white truncate">
                    {lead.name}
                  </p>
                  <p className="text-xs text-gray-450 dark:text-gray-400 font-medium truncate">
                    {lead.company}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-1 shrink-0 ml-3">
                <LeadStatusBadge status={lead.status} />
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold">
                  {getRelativeTime(lead.createdAt)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <Link
          to="/leads"
          className="inline-flex items-center justify-center space-x-2 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-750 px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-gray-200 border border-gray-100 dark:border-gray-800 transition w-full shadow-sm"
        >
          <span>View All</span>
          <FiArrowRight className="text-base" />
        </Link>
      </div>
    </div>
  );
};

export default RecentLeads;
