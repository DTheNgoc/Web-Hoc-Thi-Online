import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Plus, X } from 'lucide-react';

const initialQuestionData = {
  question: '',
  options: ['', '', '', ''],
  correct: ''
};

export function AddExamModal({ onClose, onSubmit, courses }) {
  const [formData, setFormData] = useState({
    title: '',
    courseId: '',
    duration: '',
    deadline: '',
    questions: [{ ...initialQuestionData }]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      status: 'pending',
      duration: parseInt(formData.duration)
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...formData.questions];
    if (field === 'option') {
      const [optionIndex] = value;
      newQuestions[index].options[optionIndex] = value;
    } else {
      newQuestions[index][field] = value;
    }
    setFormData(prev => ({ ...prev, questions: newQuestions }));
  };

  const addQuestion = () => {
    setFormData(prev => ({
      ...prev,
      questions: [...prev.questions, { ...initialQuestionData }]
    }));
  };

  const removeQuestion = (index) => {
    if (formData.questions.length > 1) {
      const newQuestions = formData.questions.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, questions: newQuestions }));
    }
  };

  return (
    <Modal title="Tạo bài thi mới" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="examTitle" className="block text-sm font-medium text-gray-700 mb-1">
            Tiêu đề bài thi
          </label>
          <input
            type="text"
            id="examTitle"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nhập tiêu đề bài thi"
          />
        </div>

        <div>
          <label htmlFor="examCourse" className="block text-sm font-medium text-gray-700 mb-1">
            Khóa học
          </label>
          <select
            id="examCourse"
            name="courseId"
            // required
            value={formData.courseId}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Chọn khóa học</option>
            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="examDuration" className="block text-sm font-medium text-gray-700 mb-1">
              Thời gian (phút)
            </label>
            <input
              type="number"
              id="examDuration"
              name="duration"
              required
              min="5"
              value={formData.duration}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="30"
            />
          </div>

          <div>
            <label htmlFor="examDeadline" className="block text-sm font-medium text-gray-700 mb-1">
              Hạn nộp
            </label>
            <input
              type="datetime-local"
              id="examDeadline"
              name="deadline"
              required
              value={formData.deadline}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Câu hỏi</label>
          <div className="space-y-6">
            {formData.questions.map((question, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-medium text-gray-600">
                    Câu hỏi {index + 1}
                  </label>
                  <button
                    type="button"
                    onClick={() => removeQuestion(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    value={question.question}
                    onChange={(e) => handleQuestionChange(index, 'question', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập câu hỏi"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  {question.options.map((option, optionIndex) => (
                    <input
                      key={optionIndex}
                      type="text"
                      value={option}
                      onChange={(e) =>
                        handleQuestionChange(index, 'option', [optionIndex, e.target.value])
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder={`Đáp án ${String.fromCharCode(65 + optionIndex)}`}
                      required
                    />
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Đáp án đúng
                  </label>
                  <select
                    value={question.correct}
                    onChange={(e) => handleQuestionChange(index, 'correct', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Chọn đáp án đúng</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addQuestion}
            className="mt-3 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Thêm câu hỏi
          </button>
        </div>

        <div className="flex justify-end space-x-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Tạo bài thi
          </button>
        </div>
      </form>
    </Modal>
  );
}