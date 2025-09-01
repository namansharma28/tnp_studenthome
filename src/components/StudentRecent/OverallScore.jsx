import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const OverallScore = () => {
  const scoreData = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    score: Math.floor(75 + Math.random() * 15)
  }));

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg col-span-2">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-semibold">Overall Score</h2>
          <div className="text-green-500 text-sm">+49</div>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={scoreData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OverallScore;
