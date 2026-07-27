import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { FiMenu, FiLogOut, FiUser, FiSun, FiMoon } from 'react-icons/fi';

const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  // Helper to resolve header title based on pathname
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Dashboard Overview';
      case '/leads':
        return 'Leads Directory';
      case '/activity':
        return 'Activity History';
      default:
        return 'CRM Console';
    }
  };

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-6 shadow-sm transition-colors">
      {/* Left section: Hamburger toggle & title */}
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none lg:hidden transition"
          aria-label="Open menu"
        >
          <FiMenu className="text-xl" />
        </button>
        <h1 className="text-lg font-bold text-gray-800 dark:text-white tracking-tight sm:text-xl">
          {getPageTitle()}
        </h1>
      </div>

      {/* Right section: Profile & Theme Toggle & Logout quick controls */}
      <div className="flex items-center space-x-3.5">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-705 transition shadow-sm"
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {theme === 'light' ? <FiMoon className="text-base" /> : <FiSun className="text-base" />}
        </button>

        {/* User profile capsule */}
        <div className="hidden sm:flex items-center space-x-2 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-800 rounded-full py-1.5 px-3.5 text-sm text-gray-700 dark:text-gray-300 font-medium">
          <FiUser className="text-gray-400 dark:text-gray-500 text-base" />
          <span>{user?.fullName}</span>
        </div>

        {/* Quick logout */}
        <button
          onClick={logout}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50/30 transition shadow-sm"
          title="Sign Out"
        >
          <FiLogOut className="text-base" />
        </button>
      </div>
    </header>
  );
};

export default Header;
