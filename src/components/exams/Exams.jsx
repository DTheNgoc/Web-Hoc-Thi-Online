import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { ExamCard } from './ExamCard';
import { ExamModal } from './ExamModal';
import { AddExamModal } from './AddExamModal';
import { useApp } from '../../context/AppContext';

export function Exams() {
  const { currentUser, exams, addExam } = useApp();
  const [selectedExam, setSelectedExam] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('all');

  const filteredExams = (exams || []).filter((exam) => {
    if (currentFilter === 'all') return true;
    return exam.status === currentFilter;
  });

  const handleAddExam = (newExam) => {
    const examData = {
      ...newExam,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      teacherId: currentUser?.id
    };
    addExam(examData);
    setShowAddModal(false);
  };

  const handleStartExam = (exam) => {
    setSelectedExam(exam);
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Bài thi và kiểm tra
        </h2>
        {currentUser?.role === 'teacher' && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Tạo bài thi
          </button>
        )}
      </div>

      <div className="mb-6">
        <div className="flex space-x-4">
          <button
            onClick={() => setCurrentFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              currentFilter === 'all'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setCurrentFilter('pending')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              currentFilter === 'pending'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Chưa làm
          </button>
          <button
            onClick={() => setCurrentFilter('completed')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              currentFilter === 'completed'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Đã hoàn thành
          </button>
        </div>
      </div>

      {filteredExams.length === 0 ? (
        <div className="text-center py-12">
          <span className="text-6xl mb-4 block">📝</span>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            Chưa có bài thi nào
          </h3>
          <p className="text-gray-500">
            {currentUser?.role === 'teacher'
              ? 'Hãy tạo bài thi đầu tiên!'
              : 'Chưa có bài thi nào được tạo.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredExams.map((exam) => (
            <ExamCard
              key={exam.id}
              exam={exam}
              onStart={() => handleStartExam(exam)}
              isTeacher={currentUser?.role === 'teacher'}
            />
          ))}
        </div>
      )}

      {selectedExam && (
        <ExamModal
          exam={selectedExam}
          onClose={() => setSelectedExam(null)}
        />
      )}

      {showAddModal && (
        <AddExamModal
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddExam}
          courses={[]} // TODO: Pass actual courses
        />
      )}
    </>
  );
}