import React, { useState } from 'react';
import { ChevronLeft, Plus } from 'lucide-react';
import { AddLessonModal } from './AddLessonModal';
import { LessonContent } from './LessonContent';
import { useApp } from '../../context/AppContext';

export function CourseDetail({ course, onBack }) {
  const { currentUser } = useApp();
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [showAddLessonModal, setShowAddLessonModal] = useState(false);
  const isTeacher = currentUser?.role === 'teacher' && course.teacherId === currentUser?.id;

  // eslint-disable-next-line no-unused-vars
  const handleAddLesson = (newLesson) => {
    // TODO: Implement lesson addition logic
    setShowAddLessonModal(false);
  };

  return (
    <div>
      <div className="mb-6">
        <button
          onClick={onBack}
          className="text-blue-600 hover:text-blue-800 mb-4 flex items-center"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Quay lại danh sách khóa học
        </button>
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {course.name}
            </h2>
            <p className="text-gray-600">{course.description}</p>
          </div>
          {isTeacher && (
            <button
              onClick={() => setShowAddLessonModal(true)}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Thêm bài học
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Danh sách bài học
            </h3>
            <div className="space-y-2">
              {course.lessons.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  Chưa có bài học nào
                </p>
              ) : (
                course.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    onClick={() => setSelectedLesson(lesson)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      lesson.completed
                        ? 'bg-green-50 border-l-4 border-green-500'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-800">
                          {lesson.title}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {lesson.duration} phút
                        </p>
                      </div>
                      <span className="text-lg">
                        {lesson.completed ? '✅' : '⏳'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-6">
            {selectedLesson ? (
              <LessonContent
                lesson={selectedLesson}
                isTeacher={isTeacher}
                onComplete={() => {
                  // TODO: Implement lesson completion logic
                }}
              />
            ) : (
              <div className="text-center py-12">
                <span className="text-6xl mb-4 block">📖</span>
                <h3 className="text-xl font-semibold text-gray-600">
                  Chọn một bài học để bắt đầu
                </h3>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAddLessonModal && (
        <AddLessonModal
          onClose={() => setShowAddLessonModal(false)}
          onSubmit={handleAddLesson}
        />
      )}
    </div>
  );
}