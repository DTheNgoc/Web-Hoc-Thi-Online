import React from 'react';
import { Book } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function RecentCourses() {
  const { currentUser, courses = [] } = useApp(); // TODO: Replace with actual course data

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Khóa học gần đây</h3>
      <div className="space-y-4">
        {courses.length === 0 ? (
          <p className="text-gray-500 text-center py-4">Chưa có khóa học nào</p>
        ) : (
          courses.map((course) => (
            <div
              key={course.id}
              className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg"
            >
              <div className={`w-12 h-12 bg-${course.color}-500 rounded-lg flex items-center justify-center`}>
                <Book className="text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">{course.name}</h4>
                <p className="text-sm text-gray-500">
                  {course.totalLessons} bài học
                </p>
              </div>
              <button
                onClick={() => {}} // TODO: Implement course navigation
                className={`bg-${course.color}-500 text-white px-4 py-2 rounded-lg hover:bg-${course.color}-600 transition-colors`}
              >
                {currentUser?.role === 'teacher' ? 'Quản lý' : 'Học'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}