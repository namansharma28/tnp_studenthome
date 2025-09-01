import React from 'react';
import Navbar from '../components/shared/Navbar';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container py-5 pb-16 w-auto mx-auto">
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
