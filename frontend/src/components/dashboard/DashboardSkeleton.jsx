import React from 'react';

const DashboardSkeleton = () => {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 animate-pulse font-sans">
      {/* Weekly Leads Analytics Chart Skeleton */}
      <div className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
        <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-md w-48 mb-6"></div>
        <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-end justify-between p-4 space-x-2">
          <div className="bg-gray-200 dark:bg-gray-800 w-full rounded-t-lg h-2/5"></div>
          <div className="bg-gray-200 dark:bg-gray-800 w-full rounded-t-lg h-1/5"></div>
          <div className="bg-gray-200 dark:bg-gray-800 w-full rounded-t-lg h-3/5"></div>
          <div className="bg-gray-200 dark:bg-gray-800 w-full rounded-t-lg h-2/5"></div>
          <div className="bg-gray-200 dark:bg-gray-800 w-full rounded-t-lg h-4/5"></div>
          <div className="bg-gray-200 dark:bg-gray-800 w-full rounded-t-lg h-1/5"></div>
          <div className="bg-gray-200 dark:bg-gray-800 w-full rounded-t-lg h-1/12"></div>
        </div>
      </div>

      {/* Recent Leads Feed Skeleton */}
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-md w-36 mb-6"></div>
          <div className="space-y-4.5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center justify-between pb-3 border-b border-gray-50 dark:border-gray-800/40 last:border-b-0 last:pb-0">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-gray-800"></div>
                  <div className="space-y-1.5">
                    <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-md w-28"></div>
                    <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-md w-20"></div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-1.5">
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-full w-14"></div>
                  <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-md w-16"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6">
          <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-xl w-full"></div>
        </div>
      </div>
    </div>
  );
};

export default DashboardSkeleton;
