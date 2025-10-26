import React from 'react';

export function CourseCard({ course, onClick, isTeacher }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-[1.02] transition-all duration-200 mb-3 md:mb-10">
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{course.name}</h3>
        <p className="text-gray-600 mb-4 uppercase font-bold">{course.description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">
            Tiến độ: {course.progress}%
          </span>
          <span className={`text-sm font-semibold text-${course.color}-600`}>
            {course.completedLessons}/{course.totalLessons} bài
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div
            className={`bg-${course.color}-600 h-2 rounded-full transition-all duration-300`}
            style={{ width: `${course.progress}%` }}
          />
        </div>
        <button
          onClick={onClick}
          className="w-full py-3 rounded-lg font-semibold transition-colors bg-green-500 text-white hover:bg-green-600"
        >
          {isTeacher ? 'Quản lý khóa học' : 'Tiếp tục học'}
        </button>
      </div>
    </div>
  );
}