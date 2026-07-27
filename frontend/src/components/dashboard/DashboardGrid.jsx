import React from 'react';
import DashboardCard from './DashboardCard.jsx';
import { FiUsers, FiUserPlus, FiCalendar, FiCheckCircle } from 'react-icons/fi';

const DashboardGrid = ({ data = {}, loading = false }) => {
  const cards = [
    {
      title: 'Total Leads',
      count: data.totalLeads,
      icon: FiUsers,
      colorScheme: 'blue',
    },
    {
      title: 'New Leads',
      count: data.newLeads,
      icon: FiUserPlus,
      colorScheme: 'purple',
    },
    {
      title: 'Follow-ups Today',
      count: data.followUpsToday,
      icon: FiCalendar,
      colorScheme: 'amber',
    },
    {
      title: 'Closed Deals',
      count: data.closedDeals,
      icon: FiCheckCircle,
      colorScheme: 'green',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <DashboardCard
          key={card.title}
          title={card.title}
          count={card.count}
          icon={card.icon}
          colorScheme={card.colorScheme}
          loading={loading}
        />
      ))}
    </div>
  );
};

export default DashboardGrid;
