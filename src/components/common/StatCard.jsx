import React from 'react';

// eslint-disable-next-line no-unused-vars
export function StatCard({ title, value, icon: Icon, color }) {
  const colorVariants = {
    blue: 'text-blue-600 bg-blue-100',
    green: 'text-green-600 bg-green-100',
    indigo: 'text-indigo-600 bg-indigo-100',
    yellow: 'text-yellow-600 bg-yellow-100'
  };

  const textColorVariants = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    indigo: 'text-indigo-600',
    yellow: 'text-yellow-600'
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:scale-[1.02] transition-transform">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <p className={`text-2xl font-bold ${textColorVariants[color]}`}>{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorVariants[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}