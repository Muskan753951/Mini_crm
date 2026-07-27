import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import activityService from '../services/activityService.js';
import ActivityTimeline from '../components/activity/ActivityTimeline.jsx';
import EmptyTimeline from '../components/activity/EmptyTimeline.jsx';
import { FiRefreshCw, FiAlertTriangle } from 'react-icons/fi';

const Activity = () => {
  const { token } = useAuth();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchActivities = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await activityService.getActivities(token);
      if (data.success) {
        setActivities(data.data);
      } else {
        setError(data.message || 'Failed to load activity logs.');
      }
    } catch (err) {
      console.error('Fetch activities error:', err);
      setError('Connection to backend failed. Please verify the API server is active.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [token]);

  return (
    <div className="space-y-6 font-sans">
      {/* Page Header */}
      <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 max-w-4xl mx-auto">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Activity History</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Real-time audit log of system modifications and CRM actions.</p>
        </div>
        {!error && (
          <button
            onClick={fetchActivities}
            disabled={loading}
            className="inline-flex items-center space-x-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm transition disabled:opacity-50"
          >
            <FiRefreshCw className={`text-base ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Logs</span>
          </button>
        )}
      </div>

      {/* Main Content Area */}
      {loading ? (
        /* Loading skeleton loader spin overlays */
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
          <p className="text-sm font-medium text-gray-500">Loading timeline data...</p>
        </div>
      ) : error ? (
        /* Error boundaries Retry */
        <div className="rounded-2xl border border-red-100 bg-red-50/30 p-8 text-center shadow-sm max-w-4xl mx-auto">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 mb-4">
            <FiAlertTriangle className="text-2xl" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Failed to Fetch Activity Logs</h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">{error}</p>
          <button
            onClick={fetchActivities}
            className="inline-flex items-center space-x-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10 transition"
          >
            <FiRefreshCw className="text-base" />
            <span>Retry Connection</span>
          </button>
        </div>
      ) : activities.length === 0 ? (
        /* Empty layout */
        <EmptyTimeline />
      ) : (
        /* Vertical timeline logs layout */
        <ActivityTimeline activities={activities} />
      )}
    </div>
  );
};

export default Activity;
