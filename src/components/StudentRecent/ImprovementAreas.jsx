import React from 'react';

const ImprovementAreas = () => {
  const improvementAreas = [
    { area: 'Problem Solving', progress: 36 },
    { area: 'Data Structures', progress: 38 },
    { area: 'Algorithms', progress: 36 }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Improvement Areas</h2>
        <a href="#" className="text-red-500 text-sm">View Details</a>
      </div>
      <div className="space-y-4">
        {improvementAreas.map((area) => (
          <div key={area.area}>
            <div className="flex justify-between text-sm mb-1">
              <span>{area.area}</span>
              <span>{area.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-red-600 h-2 rounded-full"
                style={{ width: `${area.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImprovementAreas;
