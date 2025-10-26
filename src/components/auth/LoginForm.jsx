import React, { useState } from 'react';
import { useApp } from '../../context/AppContext'; // ✅

const demoAccounts = {
  student: { email: 'student@test.com', password: '123456' },
  teacher: { email: 'teacher@test.com', password: '123456' }
};

export function LoginForm({ onShowRegister }) {
  const { login } = useApp(); // ✅ lấy login từ context
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.email === demoAccounts.student.email && formData.password === demoAccounts.student.password) {
      login({ role: 'student', name: 'Học viên Demo', email: formData.email });
    } else if (formData.email === demoAccounts.teacher.email && formData.password === demoAccounts.teacher.password) {
      login({ role: 'teacher', name: 'Giảng viên Demo', email: formData.email });
    }
  };

  const fillDemoAccount = (role) => setFormData(demoAccounts[role]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Đăng nhập</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="loginEmail" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            id="loginEmail"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nhập email của bạn"
          />
        </div>
        <div>
          <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-700 mb-1">
            Mật khẩu
          </label>
          <input
            type="password"
            id="loginPassword"
            value={formData.password}
            onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nhập mật khẩu"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          Đăng nhập
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-4">
        Chưa có tài khoản?{' '}
        <button
          onClick={onShowRegister}
          className="text-blue-600 hover:text-blue-800 font-semibold"
        >
          Đăng ký ngay
        </button>
      </p>

      <div className="mt-4 space-y-2">
        <p className="text-sm text-gray-600 text-center">Tài khoản demo:</p>
        <div className="flex space-x-2">
          <button
            type="button"
            onClick={() => fillDemoAccount('student')}
            className="flex-1 text-xs bg-blue-100 text-blue-700 px-3 py-2 rounded"
          >
            Học viên
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount('teacher')}
            className="flex-1 text-xs bg-green-100 text-green-700 px-3 py-2 rounded"
          >
            Giảng viên
          </button>
        </div>
      </div>
    </div>
  );
}
