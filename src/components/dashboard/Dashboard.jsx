import React from 'react';
import { Book, GraduationCap, Clock, Trophy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../common/StatCard';
import { CourseCard } from '../courses/CourseCard';
import { ExamCard } from '../exams/ExamCard';
import { Link } from 'react-router-dom';

export function Dashboard() {
  const { currentUser, courses, exams, examResults } = useApp();

  // Get user's courses/exams
  const userCourses = (courses || []).filter(course =>
    currentUser?.role === 'teacher' ? course.teacherId === currentUser?.id : course.students?.includes(currentUser?.id)
  ).slice(0, 3);

  const userExams = (exams || []).filter(exam =>
    currentUser?.role === 'teacher' ? exam.teacherId === currentUser?.id : exam.students?.includes(currentUser?.id)
  ).slice(0, 3);

  const stats = [
    {
      title: 'Khóa học',
      value: userCourses.length,
      icon: Book,
      color: 'blue'
    },
    {
      title: 'Bài kiểm tra',
      value: userExams.length,
      icon: GraduationCap,
      color: 'green'
    },
    {
      title: 'Giờ học',
      value: Math.round(userCourses.reduce((acc, course) => acc + (course.duration || 0), 0)),
      icon: Clock,
      color: 'indigo'
    },
    {
      title: 'Điểm trung bình',
      value: examResults.length ?
        Math.round(examResults.reduce((acc, result) => acc + result.score, 0) / examResults.length) :
        '-',
      icon: Trophy,
      color: 'yellow'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Chào mừng, {currentUser?.name || 'Bạn'}! 👋
        </h1>
        <p className="text-gray-600">
          Hãy tiếp tục hành trình học tập của bạn
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
        {/* Recent Courses */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Khóa học gần đây</h2>
            <Link
              to="/courses"
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              Xem tất cả
            </Link>
          </div>
          <div>
            {userCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
            {userCourses.length === 0 && (
              <div className="text-center py-12 col-span-full">
                <span className="text-6xl mb-4 block">📝</span>
                <p className="text-gray-500 col-span-full text-center py-4">
                  Chưa có khóa học nào
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Exams */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Bài kiểm tra gần đây</h2>
            <Link
              to="/exams"
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              Xem tất cả
            </Link>
          </div>
          <div>
            {userExams.map(exam => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
            {userExams.length === 0 && (
              <div className="text-center py-12 col-span-full">
                <span className="text-6xl mb-4 block">📝</span>
                <p className="text-gray-500 col-span-full text-center py-4">
                  Chưa có bài kiểm tra nào
                </p>
              </div>              
            )}
          </div>
        </div>
      </div>
    </div>
  );
}