import React from 'react';
import { Clock } from 'lucide-react';

export function ExamCard({ exam, onStart, isTeacher }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{exam.title}</h3>
          <p className="text-gray-600">
            {exam.questions.length} câu hỏi • {exam.duration} phút
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            exam.status === 'completed'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {exam.status === 'completed' ? 'Hoàn thành' : 'Chưa làm'}
        </span>
      </div>

      <div className="mb-4">
        {exam.status === 'completed' ? (
          <p className="text-sm text-gray-500">
            Điểm: {exam.score}/10 • Hoàn thành: {formatDate(exam.completedAt)}
          </p>
        ) : (
          <p className="text-sm text-gray-500 flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            Hạn nộp: {formatDate(exam.deadline)}
          </p>
        )}
      </div>

      <div className="text-sm text-gray-600 mb-4">
        Bài thi kiểm tra kiến thức về {exam.courseName || 'khóa học'}
      </div>

      <button
        onClick={onStart}
        className={`w-full py-3 rounded-lg font-semibold transition-colors ${
          exam.status === 'completed'
            ? 'bg-green-500 text-white hover:bg-green-600'
            : 'bg-red-500 text-white hover:bg-red-600'
        }`}
      >
        {isTeacher
          ? 'Xem chi tiết'
          : exam.status === 'completed'
          ? 'Xem kết quả'
          : 'Bắt đầu làm bài'}
      </button>
    </div>
  );
}