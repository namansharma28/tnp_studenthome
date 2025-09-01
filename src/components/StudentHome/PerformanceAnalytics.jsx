import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const PerformanceAnalytics = () => {
  // Sample data for the graph
  const data = [
    { semester: 'Sem 1', cgpa: 8.5, practiceScore: 65 },
    { semester: 'Sem 2', cgpa: 8.6, practiceScore: 70 },
    { semester: 'Sem 3', cgpa: 8.7, practiceScore: 75 },
    { semester: 'Sem 4', cgpa: 8.8, practiceScore: 72 },
    { semester: 'Sem 5', cgpa: 8.9, practiceScore: 78 },
    { semester: 'Sem 6', cgpa: 8.9, practiceScore: 82 }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Performance Analytics</h2>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="semester" />
            <YAxis yAxisId="left" orientation="left" stroke="#ef4444" domain={[0, 10]} />
            <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line 
              yAxisId="left" 
              type="monotone" 
              dataKey="cgpa" 
              name="CGPA" 
              stroke="#ef4444" 
              strokeWidth={2}
              dot={{ fill: '#ef4444', stroke: '#ef4444', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="practiceScore" 
              name="Practice Score" 
              stroke="#9ca3af" 
              strokeWidth={2}
              dot={{ fill: '#9ca3af', stroke: '#9ca3af', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceAnalytics;
