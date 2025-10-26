import React from 'react';
import { Book, FileCheck, Users, Plus } from 'lucide-react';
import { StatCard } from '../common/StatCard';

export function Management({ currentUser }) {
  const stats = [
    {
      title: 'Khóa học đã tạo',
      value: '0',
      icon: <Book className="text-blue-600" />,
      color: 'blue'
    },
    {
      title: 'Bài thi đã tạo',
      value: '0',
      icon: <FileCheck className="text-purple-600" />,
      color: 'purple'
    },
    {
      title: 'Học viên',
      value: '0',
      icon: <Users className="text-green-600" />,
      color: 'green'
    }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Quản lý giảng dạy</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Khóa học của tôi
          </h3>
          <div className="space-y-3">
            <p className="text-gray-500 text-center py-4">
              Chưa có khóa học nào
            </p>
          </div>
          <button
            onClick={() => {}} // TODO: Implement course creation
            className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Tạo khóa học mới
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Bài thi của tôi
          </h3>
          <div className="space-y-3">
            <p className="text-gray-500 text-center py-4">
              Chưa có bài thi nào
            </p>
          </div>
          <button
            onClick={() => {}} // TODO: Implement exam creation
            className="w-full mt-4 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Tạo bài thi mới
          </button>
        </div>
      </div>
    </div>
  );
}