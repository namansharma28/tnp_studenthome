import React from 'react';

const Notifications = () => {
  const notifications = [
    {
      title: 'New Job Opportunity',
      description: 'Google is hiring Software Engineers. Apply before July 30th.',
      icon: '🔒',
      color: 'bg-red-100'
    },
    {
      title: 'Upcoming Hackathon',
      description: 'Register for the Annual Coding Challenge starting next week.',
      icon: '📝',
      color: 'bg-green-100'
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Recent Notifications</h2>
        <a href="#" className="text-red-600 text-sm">Mark All Read</a>
      </div>
      <div className="space-y-4">
        {notifications.map((notification, index) => (
          <div key={index} className={`${notification.color} p-4 rounded-lg`}>
            <div className="flex items-start space-x-3">
              <span className="text-xl">{notification.icon}</span>
              <div>
                <h3 className="font-medium">{notification.title}</h3>
                <p className="text-sm text-gray-600">{notification.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
