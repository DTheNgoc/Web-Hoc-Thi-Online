import React from 'react';
import { Users, BookOpen, GraduationCap, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../common/StatCard';

export function TeacherDashboard() {
  const { currentUser, courses, exams, examResults } = useApp();

  // Calculate teacher's statistics
  const teacherCourses = courses.filter(course => course.teacherId === currentUser.id);
  const teacherExams = exams.filter(exam => exam.teacherId === currentUser.id);
  const totalStudents = new Set(
    teacherCourses.flatMap(course => course.students || [])
  ).size;
  const averageScore = examResults.length 
    ? Math.round(examResults.reduce((acc, result) => acc + result.score, 0) / examResults.length)
    : 0;

  const stats = [
    {
      title: 'Tổng số học viên',
      value: totalStudents,
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Khóa học đang dạy',
      value: teacherCourses.length,
      icon: BookOpen,
      color: 'green'
    },
    {
      title: 'Bài kiểm tra',
      value: teacherExams.length,
      icon: GraduationCap,
      color: 'indigo'
    },
    {
      title: 'Điểm trung bình',
      value: `${averageScore}%`,
      icon: TrendingUp,
      color: 'yellow'
    }
  ];

  // Recent activity of students
  const recentResults = examResults
    .filter(result => 
      teacherExams.some(exam => exam.id === result.examId)
    )
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Hoạt động gần đây của học viên
        </h3>
        <div className="space-y-4">
          {recentResults.map((result, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
              <div>
                <p className="font-medium text-gray-900">{result.studentName}</p>
                <p className="text-sm text-gray-500">{result.examTitle}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">{result.score}/100</p>
                <p className="text-sm text-gray-500">
                  {new Date(result.completedAt).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>
          ))}
          {recentResults.length === 0 && (
            <p className="text-center text-gray-500 py-4">
              Chưa có hoạt động nào
            </p>
          )}
        </div>
      </div>

      {/* Course Progress */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Tiến độ khóa học
        </h3>
        <div className="space-y-4">
          {teacherCourses.map((course, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <p className="font-medium text-gray-900">{course.title}</p>
                <span className="text-sm text-gray-500">
                  {course.students?.length || 0} học viên
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full">
                <div
                  className="h-2 bg-blue-500 rounded-full"
                  style={{ width: `${(course.completedLessons / course.totalLessons) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
          {teacherCourses.length === 0 && (
            <p className="text-center text-gray-500 py-4">
              Bạn chưa có khóa học nào
            </p>
          )}
        </div>
      </div>
    </div>
  );
}