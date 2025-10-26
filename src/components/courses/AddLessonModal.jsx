import React, { useState } from 'react';
import { Modal } from '../common/Modal';

const initialFormData = {
  title: '',
  content: '',
  duration: ''
};

export function AddLessonModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState(initialFormData);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: Date.now(),
      completed: false,
      duration: parseInt(formData.duration)
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Modal title="Thêm bài học mới" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="lessonTitle" className="block text-sm font-medium text-gray-700 mb-1">
            Tiêu đề bài học
          </label>
          <input
            type="text"
            id="lessonTitle"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nhập tiêu đề bài học"
          />
        </div>

        <div>
          <label htmlFor="lessonContent" className="block text-sm font-medium text-gray-700 mb-1">
            Nội dung bài học
          </label>
          <textarea
            id="lessonContent"
            name="content"
            required
            rows="10"
            value={formData.content}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nhập nội dung bài học (hỗ trợ HTML)"
          />
        </div>

        <div>
          <label htmlFor="lessonDuration" className="block text-sm font-medium text-gray-700 mb-1">
            Thời lượng (phút)
          </label>
          <input
            type="number"
            id="lessonDuration"
            name="duration"
            required
            min="1"
            value={formData.duration}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="30"
          />
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Thêm bài học
          </button>
        </div>
      </form>
    </Modal>
  );
}