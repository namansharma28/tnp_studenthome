import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NavigationLinks } from './NavigationLinks';
import { UserMenu } from './UserMenu';
import { NotificationBell } from './NotificationBell';
import { MobileMenu } from './MobileMenu';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img src="/image/tnp_logo.png" alt="TNP Logo" className="h-8 w-8" />
              <span className="ml-2 text-xl font-semibold text-gray-900">TNP Portal</span>
            </Link>
            <NavigationLinks location={location} className="hidden md:flex ml-8" />
          </div>

          <div className="flex items-center space-x-4">
            <NotificationBell />
            <UserMenu />
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle mobile menu"
            >
              <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      <MobileMenu isOpen={isMobileMenuOpen} location={location} />
    </nav>
  );
};

export default Navbar;
