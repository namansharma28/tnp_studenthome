import React from 'react';

const WelcomeSection = () => {
  const userData = {
    name: 'Sarah',
    cgpa: 8.9,
    certificates: 12
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl w-full my-4">
      <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start space-y-4 sm:space-y-0">
        <div className="text-center sm:text-left">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Welcome back, {userData.name}!
          </h1>
          <p className="mt-1 text-sm sm:text-base text-gray-600">
            Track your academic progress and prepare for opportunities
          </p>
        </div>
        <div className="flex space-x-6 sm:space-x-8">
          <div className="text-center">
            <p className="text-xs sm:text-sm text-gray-500">Current CGPA</p>
            <p className="text-xl sm:text-2xl font-semibold text-red-600">{userData.cgpa}</p>
          </div>
          <div className="text-center">
            <p className="text-xs sm:text-sm text-gray-500">Certificates</p>
            <p className="text-xl sm:text-2xl font-semibold text-gray-900">{userData.certificates}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;
