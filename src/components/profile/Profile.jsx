import React from 'react';
import { Mail, Phone, Calendar, Book, FileCheck, Star, Clock } from 'lucide-react';
import { StatCard } from '../common/StatCard';
import { useApp } from '../../context/AppContext';

export function Profile() {
  const { currentUser } = useApp();
  const stats = currentUser?.role === 'teacher' ? [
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
      icon: <Star className="text-green-600" />,
      color: 'green'
    },
    {
      title: 'Lượt thi',
      value: '0',
      icon: <Clock className="text-orange-600" />,
      color: 'orange'
    }
  ] : [
    {
      title: 'Khóa học hoàn thành',
      value: '0',
      icon: <Book className="text-blue-600" />,
      color: 'blue'
    },
    {
      title: 'Bài thi đã làm',
      value: '0',
      icon: <FileCheck className="text-green-600" />,
      color: 'green'
    },
    {
      title: 'Điểm trung bình',
      value: '0',
      icon: <Star className="text-purple-600" />,
      color: 'purple'
    },
    {
      title: 'Thời gian học',
      value: '0h',
      icon: <Clock className="text-orange-600" />,
      color: 'orange'
    }
  ];

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Hồ sơ cá nhân</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-3xl font-bold">
                {getInitials(currentUser.name)}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {currentUser.name}
            </h3>
            <p className="text-gray-600 mb-4">
              {currentUser.role === 'teacher' ? 'Giảng viên' : 'Học viên'}
            </p>
            
            <div className="space-y-2 text-sm">
              <p className="text-gray-500 flex items-center justify-center">
                <Mail className="w-4 h-4 mr-2" />
                {currentUser.email}
              </p>
              <p className="text-gray-500 flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                {currentUser.phone || 'Chưa cập nhật'}
              </p>
              <p className="text-gray-500 flex items-center justify-center">
                <Calendar className="w-4 h-4 mr-2" />
                Tham gia: {new Date().toLocaleDateString('vi-VN')}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Thống kê</h3>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Thành tích</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                <span className="text-2xl">🏆</span>
                <div>
                  <h4 className="font-semibold text-gray-800">Người dùng mới</h4>
                  <p className="text-sm text-gray-500">
                    Chào mừng bạn đến với EduViet!
                  </p>
                </div>
              </div>
              {/* Add more achievements here */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}