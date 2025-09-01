import React from 'react';
import { Link } from 'react-router-dom';

export const navigationConfig = [
  { name: 'Dashboard', path: '/student/home' },
  { name: 'Performance', path: '/student/performance' },
  { name: 'Leaderboard', path: '/student/leaderboard' },
  { name: 'Certificates', path: '/student/certificates' },
  { name: 'Practice', path: '/student/practice' },
  { name: 'Jobs', path: '/student/jobs' }
];

export const NavigationLinks = ({ location, className }) => (
  <div className={className}>
    {navigationConfig.map((link) => (
      <Link
        key={link.path}
        to={link.path}
        className={`relative px-3 py-2 rounded-md transition-colors ${
          location.pathname === link.path
            ? 'text-gray-900 font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-red-600' 
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
        }`}
      >
        {link.name}
      </Link>
    ))}
  </div>
);
