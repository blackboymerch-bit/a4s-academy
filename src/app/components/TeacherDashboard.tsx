import { Plus, BookOpen, Users, Video, TrendingUp, Edit } from 'lucide-react';

interface TeacherDashboardProps {
  teacher: any;
  onCreateCourse: () => void;
}

export function TeacherDashboard({ teacher, onCreateCourse }: TeacherDashboardProps) {
  const teacherCourses = JSON.parse(localStorage.getItem('teacherCourses') || '{}');
  const myCourses = Object.values(teacherCourses).filter(
    (course: any) => course.teacherEmail === teacher.email
  );

  const stats = [
    {
      label: 'Total Courses',
      value: myCourses.length,
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      label: 'Total Students',
      value: teacher.students || 0,
      icon: Users,
      color: 'from-purple-500 to-pink-500'
    },
    {
      label: 'Total Lessons',
      value: myCourses.reduce((sum: number, course: any) => sum + (course.lessons?.length || 0), 0),
      icon: Video,
      color: 'from-green-500 to-emerald-500'
    },
    {
      label: 'Completion Rate',
      value: '85%',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl mb-2">Teacher Dashboard</h1>
          <p className="text-slate-600">Manage your courses and teaching materials</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-600">{stat.label}</span>
                  <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="text-3xl">{stat.value}</div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">Your Courses</h2>
            <button
              onClick={onCreateCourse}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              <Plus className="w-5 h-5" />
              Create New Course
            </button>
          </div>

          {myCourses.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl text-slate-600 mb-2">No courses yet</h3>
              <p className="text-slate-500 mb-6">Create your first course to start teaching</p>
              <button
                onClick={onCreateCourse}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                Create Your First Course
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myCourses.map((course: any) => (
                <div
                  key={course.id}
                  className="border border-slate-200 rounded-lg p-4 hover:border-indigo-500 hover:shadow-md transition-all"
                >
                  <div className={`h-32 bg-gradient-to-r ${course.color} rounded-lg mb-4`} />
                  <h3 className="text-lg mb-2">{course.title}</h3>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex items-center justify-between text-sm text-slate-500 mb-3">
                    <span>{course.lessons?.length || 0} lessons</span>
                    <span>{course.enrolledStudents || 0} students</span>
                  </div>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                    <Edit className="w-4 h-4" />
                    Edit Course
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-md p-8 text-white">
          <h3 className="text-2xl mb-2">Share Your Expertise</h3>
          <p className="mb-6 opacity-90">
            Create engaging courses with video lessons, quizzes, and interactive content to help students master music.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">📹</div>
              <div className="font-semibold mb-1">Upload Videos</div>
              <div className="opacity-80">Share video lessons and tutorials</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">📝</div>
              <div className="font-semibold mb-1">Create Quizzes</div>
              <div className="opacity-80">Test student knowledge</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">📊</div>
              <div className="font-semibold mb-1">Track Progress</div>
              <div className="opacity-80">Monitor student performance</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
