import React, { useState } from 'react';
import { Header } from './header/Header';
import { Footer } from './footer/Footer';
import { Dashboard } from '../dashboard/Dashboard';
import { Courses } from '../courses/Courses';
import { Exams } from '../exams/Exams';
import { Profile } from '../profile/Profile';
import { Management } from '../management/Management';

import { useApp } from '../../context/AppContext';

export function MainApp() {
  const { currentUser, logout } = useApp();
  const onLogout = logout;
  const [currentSection, setCurrentSection] = useState('dashboard');

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard currentUser={currentUser} />;
      case 'courses':
        return <Courses currentUser={currentUser} />;
      case 'exams':
        return <Exams currentUser={currentUser} />;
      case 'profile':
        return <Profile currentUser={currentUser} />;
      case 'management':
        return currentUser?.role === 'teacher' ? <Management currentUser={currentUser} /> : null;
      default:
        return <Dashboard currentUser={currentUser} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentUser={currentUser}
        onLogout={onLogout}
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
      />
      
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderContent()}
        </div>
      </main>

      <Footer />
    </div>
  );
}