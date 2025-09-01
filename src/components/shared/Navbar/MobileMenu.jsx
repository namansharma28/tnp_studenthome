import React from 'react';
import { Link } from 'react-router-dom';
import { navigationConfig } from './NavigationLinks';

export const MobileMenu = ({ isOpen, location }) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden border-t border-gray-200 bg-white shadow-lg animate-slideDown">
      <div className="container mx-auto px-4 py-3">
        <div className="space-y-1">
          {navigationConfig.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-3 py-2 rounded-md transition-colors ${
                location.pathname === link.path
                  ? 'bg-gray-50 text-gray-900 font-semibold'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
