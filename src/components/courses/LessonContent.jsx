import React from 'react';
import { ChevronRight } from 'lucide-react';

export function LessonContent({ lesson, isTeacher, onComplete }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{lesson.title}</h2>
        <p className="text-gray-600">Thời lượng: {lesson.duration} phút</p>
      </div>

      <div className="prose max-w-none mb-8" dangerouslySetInnerHTML={{ __html: lesson.content }} />

      <div className="flex justify-between">
        {!isTeacher && !lesson.completed && (
          <button
            onClick={onComplete}
            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            Đánh dấu hoàn thành
          </button>
        )}
        <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center">
          Bài tiếp theo
          <ChevronRight className="w-5 h-5 ml-1" />
        </button>
      </div>
    </div>
  );
}