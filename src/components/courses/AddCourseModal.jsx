import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Modal } from '../common/Modal';

const initialFormData = {
  name: '',
  description: '',
  icon: '',
  color: ''
};

export function AddCourseModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState(initialFormData);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      progress: 0,
      totalLessons: 0,
      completedLessons: 0,
      lessons: []
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Modal title="Tạo khóa học mới" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="courseName" className="block text-sm font-medium text-gray-700 mb-1">
            Tên khóa học
          </label>
          <input
            type="text"
            id="courseName"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nhập tên khóa học"
          />
        </div>

        <div>
          <label htmlFor="courseDescription" className="block text-sm font-medium text-gray-700 mb-1">
            Mô tả
          </label>
          <textarea
            id="courseDescription"
            name="description"
            required
            rows="3"
            value={formData.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Mô tả về khóa học"
          />
        </div>

        <div>
          <label htmlFor="courseIcon" className="block text-sm font-medium text-gray-700 mb-1">
            Icon
          </label>
          <select
            id="courseIcon"
            name="icon"
            required
            value={formData.icon}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Chọn icon</option>
            <option value="💻">💻 Lập trình</option>
            <option value="🎨">🎨 Thiết kế</option>
            <option value="📊">📊 Dữ liệu</option>
            <option value="🌐">🌐 Web</option>
            <option value="📱">📱 Mobile</option>
            <option value="🔒">🔒 Bảo mật</option>
            <option value="🤖">🤖 AI/ML</option>
            <option value="📈">📈 Marketing</option>
          </select>
        </div>

        <div>
          <label htmlFor="courseColor" className="block text-sm font-medium text-gray-700 mb-1">
            Màu chủ đạo
          </label>
          <select
            id="courseColor"
            name="color"
            required
            value={formData.color}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Chọn màu</option>
            <option value="blue">Xanh dương</option>
            <option value="green">Xanh lá</option>
            <option value="purple">Tím</option>
            <option value="red">Đỏ</option>
            <option value="yellow">Vàng</option>
            <option value="indigo">Chàm</option>
          </select>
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
            Tạo khóa học
          </button>
        </div>
      </form>
    </Modal>
  );
}