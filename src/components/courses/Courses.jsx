import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { CourseCard } from './CourseCard';
import { CourseModal } from './CourseModal';

export function Courses({ isNew = false }) {
  const navigate = useNavigate();
  const { currentUser, courses } = useApp();
  const [showModal, setShowModal] = useState(isNew);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, teaching, enrolled

  // Filter courses based on user role and filters
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filter === 'teaching') {
      return course.teacherId === currentUser?.id;
    } else if (filter === 'enrolled') {
      return course.students?.includes(currentUser?.id);
    }
    
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Khóa học</h1>
        {currentUser?.role === 'teacher' && (
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Tạo khóa học
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm khóa học..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tất cả khóa học</option>
            {currentUser?.role === 'teacher' && (
              <option value="teaching">Khóa học của tôi</option>
            )}
            <option value="enrolled">Đã đăng ký</option>
          </select>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
        {filteredCourses.length === 0 && (
          <p className="col-span-full text-center text-gray-500 py-8">
            {searchTerm
              ? 'Không tìm thấy khóa học phù hợp'
              : currentUser?.role === 'teacher'
              ? 'Hãy tạo khóa học đầu tiên của bạn!'
              : 'Chưa có khóa học nào'}
          </p>
        )}
      </div>

      {/* Create Course Modal */}
      {showModal && (
        <CourseModal
          onClose={() => {
            setShowModal(false);
            if (isNew) navigate('/courses');
          }}
        />
      )}
    </div>
  );
}