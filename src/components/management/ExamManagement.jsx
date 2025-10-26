import React, { useState } from 'react';
import { Search, Filter, Plus, MoreVertical, Edit2, Trash2, Eye } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ExamManagement() {
  const { exams, currentUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, upcoming, active, completed
  const [showModal, setShowModal] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);

  // Filter exams
  const filteredExams = exams
    .filter(exam => exam.teacherId === currentUser.id)
    .filter(exam => {
      const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (!matchesSearch) return false;

      const now = new Date();
      const startDate = new Date(exam.startDate);
      const endDate = new Date(exam.endDate);

      if (filter === 'upcoming') {
        return startDate > now;
      } else if (filter === 'active') {
        return startDate <= now && endDate >= now;
      } else if (filter === 'completed') {
        return endDate < now;
      }
      
      return true;
    });

  const handleEditExam = (exam) => {
    setSelectedExam(exam);
    setShowModal(true);
  };

  const getStatusBadgeColor = (exam) => {
    const now = new Date();
    const startDate = new Date(exam.startDate);
    const endDate = new Date(exam.endDate);

    if (startDate > now) {
      return 'bg-blue-100 text-blue-800';
    } else if (endDate < now) {
      return 'bg-gray-100 text-gray-800';
    }
    return 'bg-green-100 text-green-800';
  };

  const getStatusText = (exam) => {
    const now = new Date();
    const startDate = new Date(exam.startDate);
    const endDate = new Date(exam.endDate);

    if (startDate > now) {
      return 'Sắp diễn ra';
    } else if (endDate < now) {
      return 'Đã kết thúc';
    }
    return 'Đang diễn ra';
  };

  return (
    <div className="space-y-6">
      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm bài kiểm tra..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="appearance-none pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tất cả</option>
              <option value="upcoming">Sắp diễn ra</option>
              <option value="active">Đang diễn ra</option>
              <option value="completed">Đã kết thúc</option>
            </select>
            <Filter className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <button
            onClick={() => {
              setSelectedExam(null);
              setShowModal(true);
            }}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Tạo bài kiểm tra
          </button>
        </div>
      </div>

      {/* Exams Table */}
      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Bài kiểm tra
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Thời gian
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Số người làm
              </th>
              <th className="px-6 py-3 relative">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredExams.map((exam) => (
              <tr key={exam.id}>
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {exam.title}
                    </div>
                    <div className="text-sm text-gray-500 line-clamp-1">
                      {exam.description}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {exam.duration} phút
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(exam.startDate).toLocaleDateString('vi-VN')}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(exam)}`}>
                    {getStatusText(exam)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {exam.submissions?.length || 0} / {exam.students?.length || 0}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="relative group">
                    <button className="text-gray-400 hover:text-gray-500">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                    <div className="hidden group-hover:block absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
                      <div className="py-1">
                        <button
                          onClick={() => {/* View results */}}
                          className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Xem kết quả
                        </button>
                        <button
                          onClick={() => handleEditExam(exam)}
                          className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <Edit2 className="h-4 w-4 mr-2" />
                          Chỉnh sửa
                        </button>
                        <button
                          onClick={() => {/* Delete exam */}}
                          className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Xóa
                        </button>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredExams.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Không tìm thấy bài kiểm tra nào
          </div>
        )}
      </div>

      {/* Create/Edit Exam Modal */}
      {showModal && (
        <ExamModal
          exam={selectedExam}
          onClose={() => {
            setShowModal(false);
            setSelectedExam(null);
          }}
        />
      )}
    </div>
  );
}

// eslint-disable-next-line no-unused-vars
function ExamModal({ exam, onClose }) {
  // Add exam form implementation
  return null;
}