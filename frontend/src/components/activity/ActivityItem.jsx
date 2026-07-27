import React from 'react';
import ActivityIcon from './ActivityIcon.jsx';

const ActivityItem = ({ activity, isLast = false }) => {
  // Format date helper
  const formatDateTime = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="relative flex items-start space-x-4 pb-8 group font-sans">
      {/* Vertical connector line */}
      {!isLast && (
        <span
          className="absolute top-10 left-5 -ml-px h-full w-0.5 bg-gray-200 dark:bg-gray-800 group-hover:bg-gray-300 dark:group-hover:bg-gray-700 transition-colors"
          aria-hidden="true"
        />
      )}

      {/* Action Category Icon */}
      <div className="relative z-10 flex-shrink-0">
        <ActivityIcon action={activity.action} />
      </div>

      {/* Content Block */}
      <div className="min-w-0 flex-1 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-2xl p-4.5 shadow-sm hover:shadow dark:hover:border-gray-700 transition">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight">
              {activity.action}
            </h4>
            <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {activity.description}
            </p>
          </div>
          <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 whitespace-nowrap self-start sm:self-auto">
            {formatDateTime(activity.createdAt)}
          </span>
        </div>

        {/* User Metadata Footer */}
        <div className="mt-3.5 pt-2.5 border-t border-gray-100 dark:border-gray-800 flex items-center space-x-1.5 text-xs text-gray-500 dark:text-gray-400">
          <div className="h-5 w-5 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-[10px]">
            {activity.user?.fullName?.charAt(0).toUpperCase() || 'S'}
          </div>
          <span>Logged by: <span className="font-semibold text-gray-700 dark:text-gray-300">{activity.user?.fullName || 'System'}</span></span>
        </div>
      </div>
    </div>
  );
};

export default ActivityItem;
