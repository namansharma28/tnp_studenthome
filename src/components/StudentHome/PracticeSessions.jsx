import React from 'react';

const PracticeSessions = () => {
  const sessions = [
    {
      id: 1,
      title: 'Data Structures',
      questions: 45,
      duration: '2 hours'
    },
    {
      id: 2,
      title: 'Algorithms',
      questions: 30,
      duration: '1.5 hours'
    }
  ];

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900">Practice Sessions</h2>
        <a href="#" className="text-xs sm:text-sm text-red-600 hover:text-red-700 hover:underline">View All</a>
      </div>
      <div className="space-y-3 sm:space-y-4">
        {sessions.map((session) => (
          <div key={session.id} className="border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm sm:text-base text-gray-900 truncate">{session.title}</h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1">
                  {session.questions} questions • {session.duration}
                </p>
              </div>
              <button className="w-full sm:w-auto bg-red-600 text-white py-1.5 sm:py-2 px-4 rounded-lg hover:bg-red-700 transition-colors text-sm whitespace-nowrap">
                Start Practice
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PracticeSessions;
