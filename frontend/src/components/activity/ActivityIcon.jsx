import React from 'react';
import { FiUserPlus, FiEdit2, FiTrash2, FiRefreshCw, FiCpu, FiInfo } from 'react-icons/fi';

const ActivityIcon = ({ action }) => {
  const configs = {
    'Lead Created': {
      icon: FiUserPlus,
      bg: 'bg-green-50 border-green-200 text-green-600',
    },
    'Lead Updated': {
      icon: FiEdit2,
      bg: 'bg-amber-55/70 border-amber-200/50 text-amber-600',
    },
    'Lead Deleted': {
      icon: FiTrash2,
      bg: 'bg-red-50 border-red-250/60 text-red-600',
    },
    'Lead Status Changed': {
      icon: FiRefreshCw,
      bg: 'bg-purple-50 border-purple-200 text-purple-600',
    },
    'AI Follow-up Generated': {
      icon: FiCpu,
      bg: 'bg-blue-50 border-blue-200 text-blue-600',
    },
  };

  const current = configs[action] || {
    icon: FiInfo,
    bg: 'bg-gray-50 border-gray-200 text-gray-500',
  };

  const Icon = current.icon;

  return (
    <div className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 shadow-sm ${current.bg}`}>
      <Icon className="text-base" />
    </div>
  );
};

export default ActivityIcon;
