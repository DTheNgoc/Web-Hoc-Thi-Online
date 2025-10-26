import React, { useState } from 'react';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import { GraduationCap } from 'lucide-react';

export function AuthScreen() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="min-h-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">THẦY NINH - TRẦN GIA</h1>
          <p className="text-gray-600 mt-2">Nền tảng học và thi trực tuyến</p>
        </div>

        {showLogin ? (
          <LoginForm
            onShowRegister={() => setShowLogin(false)} 
          />
        ) : (
          <RegisterForm 
            onShowLogin={() => setShowLogin(true)} 
            onRegisterSuccess={() => setShowLogin(true)} 
          />
        )}
      </div>
    </div>
  );
}