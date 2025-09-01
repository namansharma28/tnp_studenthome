import React from 'react';

const LatestCertificates = () => {
  const certificates = [
    {
      id: 1,
      title: 'Python Programming',
      issueDate: 'Issued on May 15, 2025',
      icon: '🎓'
    },
    {
      id: 2,
      title: 'Python Programming',
      issueDate: 'Issued on May 15, 2025',
      icon: '🎓'
    }
  ];

  return (
    <div className="bg-white py-4 sm:p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 h-full w-full">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900">Latest Certificates</h2>
        <a href="#" className="text-xs sm:text-sm text-red-600 hover:text-red-700 hover:underline">View All</a>
      </div>
      <div className="space-y-3 sm:space-y-4">
        {certificates.map((certificate) => (
          <div key={certificate.id} className="border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-start sm:items-center">
              <span className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center text-base sm:text-xl">
                {certificate.icon}
              </span>
              <div className="ml-2 sm:ml-3 flex-grow min-w-0">
                <h3 className="font-medium text-sm sm:text-base text-gray-900 truncate">{certificate.title}</h3>
                <p className="text-xs sm:text-sm text-gray-500">{certificate.issueDate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestCertificates;
