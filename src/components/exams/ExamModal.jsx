import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Clock, ChevronLeft, ChevronRight } from 'lucide-react';

export function ExamModal({ exam, onClose }) {
  const [timeRemaining, setTimeRemaining] = useState(exam.duration * 60);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };

  const handleAnswer = (answer) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: answer,
    }));
  };

  const currentQuestion = exam.questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = ((currentQuestionIndex + 1) / exam.questions.length) * 100;

  const handleSubmit = () => {
    setIsSubmitting(true);
    // TODO: Implement exam submission logic
    onClose();
  };

  return (
    <Modal
      title={exam.title}
      onClose={() => {
        if (window.confirm('Bạn có chắc muốn thoát khỏi bài thi?')) {
          onClose();
        }
      }}
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex justify-between items-center w-full">
            <span className="text-sm text-gray-500">
              Câu hỏi {currentQuestionIndex + 1} / {exam.questions.length}
            </span>
            <div className="text-right">
              <p className="text-sm text-gray-500">Thời gian còn lại</p>
              <p className="text-xl font-bold text-red-600">
                {formatTime(timeRemaining)}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-500">
              Đã trả lời: {answeredCount}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Câu {currentQuestionIndex + 1}: {currentQuestion.question}
          </h3>
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <label
                key={index}
                className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="radio"
                  name="answer"
                  value={String.fromCharCode(65 + index)}
                  checked={answers[currentQuestionIndex] === String.fromCharCode(65 + index)}
                  onChange={(e) => handleAnswer(e.target.value)}
                  className="text-blue-600"
                />
                <span>
                  {String.fromCharCode(65 + index)}. {option}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
            disabled={currentQuestionIndex === 0}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Câu trước
          </button>
          <div className="space-x-3">
            <button
              onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
              disabled={currentQuestionIndex === exam.questions.length - 1}
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center"
            >
              Câu tiếp
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Đang nộp bài...' : 'Nộp bài thi'}
          </button>
        </div>
      </div>
    </Modal>
  );
}