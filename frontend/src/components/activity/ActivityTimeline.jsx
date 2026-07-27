import React from 'react';
import ActivityItem from './ActivityItem.jsx';

const ActivityTimeline = ({ activities = [] }) => {
  return (
    <div className="flow-root max-w-4xl mx-auto py-2">
      <ul role="list" className="-mb-8">
        {activities.map((activity, index) => (
          <li key={activity._id || index}>
            <ActivityItem
              activity={activity}
              isLast={index === activities.length - 1}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityTimeline;
