import React from 'react';

const Leaderboard = () => {
  const leaderboardData = [
    { rank: 1, name: 'Aradhya Joshi', email: 'aradhya@mit.edu', university: 'MIT', score: 98.5 },
    { rank: 2, name: 'Emma Johnson', email: 'emma.j@stanford.edu', university: 'Stanford', score: 93.2 }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Leaderboard</h2>
        <a href="#" className="text-red-600 text-sm">View All</a>
      </div>
      <table className="w-full">
        <thead>
          <tr className="text-left text-sm text-gray-500">
            <th className="pb-3">Rank</th>
            <th className="pb-3">Student</th>
            <th className="pb-3">University</th>
            <th className="pb-3">Score</th>
          </tr>
        </thead>
        <tbody>
          {leaderboardData.map((student) => (
            <tr key={student.rank} className="border-t">
              <td className="py-3">{student.rank}</td>
              <td className="py-3">
                <div>
                  <div className="font-medium">{student.name}</div>
                  <div className="text-sm text-gray-500">{student.email}</div>
                </div>
              </td>
              <td className="py-3">{student.university}</td>
              <td className="py-3">{student.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;
