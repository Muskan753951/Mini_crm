import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Pagination = ({ currentPage, totalPages, onPageChange, totalRecords = 0, limit = 10 }) => {
  if (totalPages <= 1) return null;

  // Generate page numbers array
  const pages = [];
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const startRecord = (currentPage - 1) * limit + 1;
  const endRecord = Math.min(currentPage * limit, totalRecords);

  return (
    <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-2xl p-4.5 shadow-sm transition">
      
      {/* Records text helper */}
      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 text-center sm:text-left">
        Showing <span className="text-gray-800 dark:text-white font-bold">{startRecord}</span> to{' '}
        <span className="text-gray-800 dark:text-white font-bold">{endRecord}</span> of{' '}
        <span className="text-gray-800 dark:text-white font-bold">{totalRecords}</span> leads
      </span>

      {/* Button controls */}
      <div className="flex items-center justify-center space-x-1.5 self-center sm:self-auto">
        {/* Previous Page Button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="inline-flex items-center justify-center p-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-55 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm"
          title="Previous Page"
        >
          <FiChevronLeft className="text-base" />
        </button>

        {/* First page indicator if skipped */}
        {startPage > 1 && (
          <>
            <button
              onClick={() => onPageChange(1)}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-55 dark:hover:bg-gray-800 transition"
            >
              1
            </button>
            {startPage > 2 && <span className="text-gray-400 dark:text-gray-500 text-xs px-1">...</span>}
          </>
        )}

        {/* Dynamic page numbers listing */}
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-sm border ${
              page === currentPage
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-indigo-600/10'
                : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-55 dark:hover:bg-gray-800'
            }`}
          >
            {page}
          </button>
        ))}

        {/* Last page indicator if skipped */}
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="text-gray-400 dark:text-gray-500 text-xs px-1">...</span>}
            <button
              onClick={() => onPageChange(totalPages)}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-55 dark:hover:bg-gray-800 transition"
            >
              {totalPages}
            </button>
          </>
        )}

        {/* Next Page Button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="inline-flex items-center justify-center p-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-55 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm"
          title="Next Page"
        >
          <FiChevronRight className="text-base" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
