import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { FiTrendingUp, FiActivity } from 'react-icons/fi';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 p-3 rounded-xl shadow-lg font-sans">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Leads Created</p>
        <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
          {payload[0].value} {payload[0].value === 1 ? 'Lead' : 'Leads'}
        </p>
      </div>
    );
  }
  return null;
};

const WeeklyLeadsChart = ({ data = [], loading }) => {
  // Check if all counts are 0 to trigger empty state
  const isEmpty = data.length === 0 || data.every(item => item.count === 0);

  if (isEmpty) {
    return (
      <div className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm flex flex-col justify-between h-[385px] font-sans">
        <div className="flex items-center justify-between border-b border-gray-50 dark:border-gray-800/40 pb-3">
          <h3 className="text-base font-bold text-gray-800 dark:text-white flex items-center space-x-2">
            <FiActivity className="text-indigo-500" />
            <span>Weekly Leads Analytics</span>
          </h3>
        </div>
        <div className="flex flex-col items-center justify-center flex-1 py-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30 mb-4 animate-bounce">
            <FiTrendingUp className="text-xl" />
          </div>
          <h4 className="text-sm font-bold text-gray-800 dark:text-white mb-1">No leads recorded this week</h4>
          <p className="text-xs text-gray-400 dark:text-gray-500 text-center max-w-xs">
            Start adding leads inside your directory to visualize weekly performance metrics.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm flex flex-col justify-between h-[385px] font-sans transition-all duration-300">
      <div className="flex items-center justify-between border-b border-gray-50 dark:border-gray-800/40 pb-3">
        <h3 className="text-base font-bold text-gray-800 dark:text-white flex items-center space-x-2">
          <FiActivity className="text-indigo-500" />
          <span>Weekly Leads Analytics</span>
        </h3>
        <span className="text-xs bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 px-2.5 py-1 rounded-lg border border-indigo-100/50 dark:border-indigo-900/20 font-semibold">
          Last 7 Days
        </span>
      </div>

      <div className="flex-1 w-full h-[260px] mt-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="indigoGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#818cf8" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--grid-color, rgba(229, 231, 235, 0.5))"
              className="stroke-gray-100 dark:stroke-gray-800/40"
            />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              fontSize={11}
              fontWeight={600}
              className="fill-gray-400 dark:fill-gray-500"
              dy={10}
            />
            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              fontSize={11}
              fontWeight={600}
              className="fill-gray-400 dark:fill-gray-500"
              dx={-5}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: 'rgba(79, 70, 229, 0.04)', radius: 8 }}
            />
            <Bar
              dataKey="count"
              fill="url(#indigoGradient)"
              radius={[6, 6, 0, 0]}
              maxBarSize={36}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeeklyLeadsChart;
