import React, { useState } from 'react';
import { X, Plus, GripVertical, Trash2, Upload } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function CourseModal({ course, onClose }) {
  const { addCourse, updateCourse } = useApp();
  const [formData, setFormData] = useState({
    title: course?.title || '',
    description: course?.description || '',
    thumbnail: course?.thumbnail || '',
    duration: course?.duration || 0,
    status: course?.status || 'draft',
    lessons: course?.lessons || []
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const courseData = {
      ...formData,
      id: course?.id || Date.now().toString(),
      createdAt: course?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (course) {
      updateCourse(courseData);
    } else {
      addCourse(courseData);
    }
    onClose();
  };

  const addLesson = () => {
    setFormData(prev => ({
      ...prev,
      lessons: [
        ...prev.lessons,
        {
          id: Date.now().toString(),
          title: '',
          description: '',
          content: '',
          duration: 0
        }
      ]
    }));
  };

  const updateLesson = (index, updates) => {
    setFormData(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, i) => 
        i === index ? { ...lesson, ...updates } : lesson
      )
    }));
  };

  const removeLesson = (index) => {
    setFormData(prev => ({
      ...prev,
      lessons: prev.lessons.filter((_, i) => i !== index)
    }));
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, thumbnail: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900">
              {course ? 'Chỉnh sửa khóa học' : 'Tạo khóa học mới'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">
                  Tiêu đề
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">
                  Mô tả
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Thời lượng (giờ)
                </label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                  required
                  min="0"
                  step="0.5"
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Trạng thái
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="draft">Bản nháp</option>
                  <option value="active">Đang hoạt động</option>
                </select>
              </div>

              {/* Thumbnail Upload */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">
                  Ảnh bìa
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                  <div className="space-y-1 text-center">
                    {formData.thumbnail ? (
                      <div className="relative">
                        <img
                          src={formData.thumbnail}
                          alt="Course thumbnail"
                          className="mx-auto h-48 w-auto object-cover rounded"
                        />
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, thumbnail: '' }))}
                          className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-sm text-gray-500 hover:text-gray-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600">
                          <label
                            htmlFor="thumbnail-upload"
                            className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500"
                          >
                            <span>Tải ảnh lên</span>
                            <input
                              id="thumbnail-upload"
                              type="file"
                              accept="image/*"
                              onChange={handleThumbnailChange}
                              className="sr-only"
                            />
                          </label>
                          <p className="pl-1">hoặc kéo thả vào đây</p>
                        </div>
                        <p className="text-xs text-gray-500">
                          PNG, JPG, GIF tối đa 10MB
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Lessons */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-base font-medium text-gray-900">
                  Nội dung khóa học
                </h4>
                <button
                  type="button"
                  onClick={addLesson}
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded text-blue-700 bg-blue-100 hover:bg-blue-200"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Thêm bài học
                </button>
              </div>

              <div className="space-y-4">
                {formData.lessons.map((lesson, lessonIndex) => (
                  <div
                    key={lesson.id}
                    className="border border-gray-200 rounded-lg p-4 space-y-4"
                  >
                    <div className="flex items-center gap-2">
                      <GripVertical className="h-5 w-5 text-gray-400 cursor-move" />
                      <input
                        type="text"
                        value={lesson.title}
                        onChange={(e) => updateLesson(lessonIndex, { title: e.target.value })}
                        placeholder="Tiêu đề bài học"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeLesson(lessonIndex)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="pl-7 space-y-4">
                      <textarea
                        value={lesson.description}
                        onChange={(e) => updateLesson(lessonIndex, { description: e.target.value })}
                        placeholder="Mô tả bài học"
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />

                      <div className="flex items-center gap-4">
                        <div className="w-32">
                          <label className="block text-sm font-medium text-gray-700">
                            Thời lượng (phút)
                          </label>
                          <input
                            type="number"
                            value={lesson.duration}
                            onChange={(e) => updateLesson(lessonIndex, { duration: parseInt(e.target.value) })}
                            min="0"
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                {course ? 'Cập nhật' : 'Tạo khóa học'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}