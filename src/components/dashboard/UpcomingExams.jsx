import React from 'react';
import { FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function UpcomingExams() {
  const { currentUser, exams = [] } = useApp();

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Bài thi sắp tới</h3>
      <div className="space-y-4">
        {exams.length === 0 ? (
          <p className="text-gray-500 text-center py-4">Không có bài thi nào</p>
        ) : (
          exams.map((exam) => (
            <div
              key={exam.id}
              className="border-l-4 border-red-500 pl-4 py-2"
            >
              <h4 className="font-semibold text-gray-800">{exam.title}</h4>
              <p className="text-sm text-gray-500">
                Thời gian: {exam.duration} phút
              </p>
              <button
                onClick={() => {}} // TODO: Implement exam navigation
                className="mt-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm"
              >
                {currentUser?.role === 'teacher' ? 'Xem chi tiết' : 'Làm bài'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}