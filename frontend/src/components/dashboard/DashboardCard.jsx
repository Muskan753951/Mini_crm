import React from 'react';

const DashboardCard = ({ title, count, icon: Icon, colorScheme = 'blue', loading = false }) => {
  // Define color variations based on theme property
  const colorMaps = {
    blue: {
      bg: 'bg-blue-50/70 border-blue-100/50',
      icon: 'bg-blue-500 text-white shadow-blue-500/20',
      text: 'text-blue-600',
    },
    amber: {
      bg: 'bg-amber-50/70 border-amber-100/50',
      icon: 'bg-amber-500 text-white shadow-amber-500/20',
      text: 'text-amber-600',
    },
    green: {
      bg: 'bg-green-50/70 border-green-100/50',
      icon: 'bg-green-500 text-white shadow-green-500/20',
      text: 'text-green-600',
    },
    purple: {
      bg: 'bg-purple-50/70 border-purple-100/50',
      icon: 'bg-purple-500 text-white shadow-purple-500/20',
      text: 'text-purple-600',
    },
  };

  const scheme = colorMaps[colorScheme] || colorMaps.blue;

  // Pulse skeleton loader
  if (loading) {
    return (
      <div className="animate-pulse rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="space-y-3 flex-1">
            <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-800"></div>
            <div className="h-8 w-16 rounded bg-gray-200 dark:bg-gray-800"></div>
          </div>
          <div className="h-12 w-12 rounded-xl bg-gray-200 dark:bg-gray-800"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-tight">{title}</p>
          <h3 className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {count ?? 0}
          </h3>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105 ${scheme.icon}`}>
          <Icon className="text-xl" />
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
