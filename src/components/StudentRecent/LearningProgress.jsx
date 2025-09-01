import React from 'react';

const LearningProgress = () => {
  const learningProgress = [
    {
      title: 'Completed Data Structures Course',
      subtitle: 'Finished with 95% score',
      date: '2 days ago',
      icon: '✓',
      color: 'bg-red-600'
    },
    {
      title: 'Started Algorithm Specialization',
      subtitle: 'Completed 2 of 6 modules',
      date: '1 week ago',
      icon: '↗',
      color: 'bg-green-500'
    },
    {
      title: 'Achieved Personal Best',
      subtitle: 'First place in university hackathon',
      date: '2 weeks ago',
      icon: '🏆',
      color: 'bg-blue-400'
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Learning Progress</h2>
        <a href="#" className="text-red-600 text-sm">View Timeline</a>
      </div>
      <div className="space-y-4">
        {learningProgress.map((item, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className={`${item.color} w-8 h-8 rounded-full flex items-center justify-center text-white flex-shrink-0`}>
              {item.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.subtitle}</p>
              <p className="text-xs text-gray-400 mt-1">{item.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearningProgress;
