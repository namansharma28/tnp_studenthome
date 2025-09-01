import React from 'react';

const RecentActivities = () => {
  const activities = [
    {
      id: 1,
      type: 'certification',
      title: 'Completed Python Certification',
      time: '2 hours ago',
      icon: '✓'
    },
    {
      id: 2,
      type: 'practice',
      title: 'Practice Session: Data Structures',
      time: 'Yesterday',
      icon: '⚡'
    },
    {
      id: 3,
      type: 'opportunity',
      title: 'New Placement Opportunity: Google',
      time: '2 days ago',
      icon: '📋'
    }
  ];

  const getActivityColor = (type) => {
    switch (type) {
      case 'certification':
        return 'bg-green-100 text-green-600';
      case 'practice':
        return 'bg-blue-100 text-blue-600';
      case 'opportunity':
        return 'bg-purple-100 text-purple-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900">Recent Activities</h2>
        <a href="#" className="text-xs sm:text-sm text-red-600 hover:text-red-700 hover:underline">View All</a>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start group">
            <span className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg ${getActivityColor(activity.type)} flex items-center justify-center text-base sm:text-lg transition-transform group-hover:scale-110`}>
              {activity.icon}
            </span>
            <div className="ml-2 sm:ml-3 min-w-0">
              <p className="text-xs sm:text-sm font-medium text-gray-900 truncate">{activity.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;
