import React from 'react';
import { Link } from 'react-router-dom';

export const UserMenu = () => {
  return (
    <div className="relative group">
      <button className="flex items-center space-x-2 focus:outline-none">
        <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-gray-200">
          <img
            src="/image/profile.jpg"
            alt="Profile"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "https://ui-avatars.com/api/?name=Student&background=random";
            }}
          />
        </div>
        <svg className="w-4 h-4 text-gray-400 transition-transform group-hover:rotate-180" 
             fill="none" 
             stroke="currentColor" 
             viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div className="hidden group-hover:block absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 animate-fadeIn">
        <Link 
          to="/student/profile" 
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Your Profile
        </Link>
        <Link 
          to="/student/settings" 
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Settings
        </Link>
        <hr className="my-1 border-gray-200" />
        <Link 
          to="/logout" 
          className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
        >
          Sign out
        </Link>
      </div>
    </div>
  );
};
