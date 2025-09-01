import React from 'react';

const ActionButtons = () => {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors">
        Start Practice
      </button>
      <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
        View Full Stats
      </button>
      <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
        Update Profile
      </button>
      <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
        Settings
      </button>
    </div>
  );
};

export default ActionButtons;
