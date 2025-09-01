import React from 'react';

const PlacementOpportunities = () => {
  const opportunities = [
    {
      company: 'Google',
      position: 'Software Engineer',
      logo: '/company-logos/google.png'
    },
    {
      company: 'Microsoft',
      position: 'Data Scientist',
      logo: '/company-logos/microsoft.png'
    }
  ];

  return (
    <div className="p-4 sm:p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex flex-wrap justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-base sm:text-xl font-semibold">Placement Opportunities</h2>
        <a href="#" className="text-xs sm:text-sm text-red-600 hover:text-red-700 hover:underline">View All</a>
      </div>
      <div className="space-y-3 sm:space-y-4">
        {opportunities.map((opportunity, index) => (
          <div key={index} className="p-3 sm:p-4 border rounded-lg hover:shadow-md transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center flex-1 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-lg flex-shrink-0"></div>
                <div className="ml-3 flex-1 min-w-0">
                  <h3 className="font-medium text-sm sm:text-base truncate">{opportunity.position}</h3>
                  <p className="text-xs sm:text-sm text-gray-600">{opportunity.company}</p>
                </div>
              </div>
              <button className="w-full sm:w-auto px-4 border border-red-500 text-red-500 py-1.5 sm:py-2 rounded-lg hover:bg-red-50 text-sm transition-colors">
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlacementOpportunities;