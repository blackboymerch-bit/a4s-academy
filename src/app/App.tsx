import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { AuthPage } from './components/AuthPage';
import { TeacherSignup } from './components/TeacherSignup';
import { Dashboard } from './components/Dashboard';
import { CourseViewer } from './components/CourseViewer';
import { Header } from './components/Header';
import { UserProfile } from './components/UserProfile';
import { TeacherDashboard } from './components/TeacherDashboard';
import { CourseCreator } from './components/CourseCreator';

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showTeacherSignup, setShowTeacherSignup] = useState(false);
  const [showCourseCreator, setShowCourseCreator] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('musicAcademyCurrentUser');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to parse user data');
      }
    }

    const handleHashChange = () => {
      if (window.location.hash === '#teacher') {
        setShowTeacherSignup(true);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (user: any) => {
    setCurrentUser(user);
    localStorage.setItem('musicAcademyCurrentUser', JSON.stringify(user));
    setShowTeacherSignup(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedCourse(null);
    setShowCourseCreator(false);
    localStorage.removeItem('musicAcademyCurrentUser');
    window.location.hash = '';
  };

  const handleUpdateUser = (updatedUser: any) => {
    setCurrentUser(updatedUser);
  };

  if (!currentUser) {
    if (showTeacherSignup) {
      return (
        <>
          <TeacherSignup
            onSignup={handleLogin}
            onBackToStudent={() => {
              setShowTeacherSignup(false);
              window.location.hash = '';
            }}
          />
          <Toaster position="top-center" richColors />
        </>
      );
    }

    return (
      <>
        <AuthPage onLogin={handleLogin} />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentUser.isTeacher) {
    return (
      <div className="size-full">
        <Header
          user={currentUser}
          onLogout={handleLogout}
          onOpenProfile={() => setShowProfile(true)}
        />

        {showCourseCreator ? (
          <CourseCreator
            teacher={currentUser}
            onBack={() => setShowCourseCreator(false)}
          />
        ) : (
          <TeacherDashboard
            teacher={currentUser}
            onCreateCourse={() => setShowCourseCreator(true)}
          />
        )}

        {showProfile && (
          <UserProfile
            user={currentUser}
            onClose={() => setShowProfile(false)}
            onUpdateUser={handleUpdateUser}
          />
        )}

        <Toaster position="top-center" richColors />
      </div>
    );
  }

  return (
    <div className="size-full">
      <Header
        user={currentUser}
        onLogout={handleLogout}
        onOpenProfile={() => setShowProfile(true)}
      />

      {selectedCourse ? (
        <CourseViewer
          courseId={selectedCourse}
          onBack={() => setSelectedCourse(null)}
        />
      ) : (
        <Dashboard onSelectCourse={setSelectedCourse} />
      )}

      {showProfile && (
        <UserProfile
          user={currentUser}
          onClose={() => setShowProfile(false)}
          onUpdateUser={handleUpdateUser}
        />
      )}

      <Toaster position="top-center" richColors />
    </div>
  );
}