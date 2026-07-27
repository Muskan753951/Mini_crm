import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import dashboardService from '../services/dashboardService.js';
import leadService from '../services/leadService.js';
import DashboardGrid from '../components/dashboard/DashboardGrid.jsx';
import WeeklyLeadsChart from '../components/dashboard/WeeklyLeadsChart.jsx';
import RecentLeads from '../components/dashboard/RecentLeads.jsx';
import DashboardSkeleton from '../components/dashboard/DashboardSkeleton.jsx';
import { FiRefreshCw, FiAlertTriangle } from 'react-icons/fi';

const Dashboard = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    followUpsToday: 0,
    closedDeals: 0,
  });
  const [weeklyData, setWeeklyData] = useState([]);
  const [recentLeads, setRecentLeads] = useState([]);
  
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    setLoadingStats(true);
    setError('');
    try {
      const data = await dashboardService.getDashboardStats(token);
      if (data.success) {
        setStats(data.data);
      } else {
        setError(data.message || 'Failed to fetch dashboard statistics.');
      }
    } catch (err) {
      console.error('Fetch dashboard stats error:', err);
      setError('Connection to backend failed. Please verify the API server is active.');
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchChartAndRecentData = async () => {
    setLoadingData(true);
    try {
      const [weeklyRes, recentRes] = await Promise.all([
        dashboardService.getWeeklyLeads(token),
        leadService.getRecentLeads(token),
      ]);

      if (weeklyRes.success) {
        setWeeklyData(weeklyRes.data);
      }
      if (recentRes.success) {
        setRecentLeads(recentRes.data);
      }
    } catch (err) {
      console.error('Error fetching dashboard widgets data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleRefreshAll = () => {
    fetchStats();
    fetchChartAndRecentData();
  };

  useEffect(() => {
    if (token) {
      fetchStats();
      fetchChartAndRecentData();
    }
  }, [token]);

  const isGlobalLoading = loadingStats && loadingData;

  return (
    <div className="space-y-8 font-sans">
      {/* Welcome Row */}
      <div className="flex flex-col space-y-2 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            Dashboard
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Real-time insights and leads performance status.
          </p>
        </div>
        {/* Refresh action */}
        {!error && (
          <button
            onClick={handleRefreshAll}
            disabled={isGlobalLoading}
            className="inline-flex items-center space-x-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm transition disabled:opacity-50"
          >
            <FiRefreshCw className={`text-base ${(loadingStats || loadingData) ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        )}
      </div>

      {/* Main Stats Block */}
      {error ? (
        /* Dynamic Error Boundary State */
        <div className="rounded-2xl border border-red-100 bg-red-50/30 p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 mb-4">
            <FiAlertTriangle className="text-2xl" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Failed to Fetch Dashboard Metrics</h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
            {error}
          </p>
          <button
            onClick={handleRefreshAll}
            className="inline-flex items-center space-x-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10 transition"
          >
            <FiRefreshCw className="text-base" />
            <span>Retry Connection</span>
          </button>
        </div>
      ) : (
        /* Normal / Loading / Empty Grid State */
        <DashboardGrid data={stats} loading={loadingStats} />
      )}

      {/* Dynamic Redesigned Sections (Chart + Recent Leads) */}
      {!error && (
        isGlobalLoading ? (
          <DashboardSkeleton />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left section: Weekly Leads Analytics Chart */}
            <WeeklyLeadsChart data={weeklyData} loading={loadingData} />

            {/* Right section: Recent Leads Feed */}
            <RecentLeads leads={recentLeads} />
          </div>
        )
      )}
    </div>
  );
};

export default Dashboard;
