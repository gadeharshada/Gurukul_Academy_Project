import React, { useState, useEffect } from 'react';
import { Store } from './store.tsx';
import { User } from './types.tsx';

import Navbar from './components/Navbar.tsx';
import LandingPage from './pages/LandingPage.tsx';
import AuthPage from './pages/AuthPage.tsx';
import Dashboard from './pages/Dashboard.tsx';
import LecturesPage from './pages/LecturesPage.tsx';
import TestsPage from './pages/TestsPage.tsx';
import AttendancePage from './pages/AttendancePage.tsx';
import NotificationsPage from './pages/NotificationsPage.tsx';
import ProfilePage from './pages/ProfilePage.tsx';
import AIScholar from './components/AIScholar.tsx';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(Store.getCurrentUser());
  const [currentView, setCurrentView] = useState<string>(
    Store.getCurrentUser() ? 'dashboard' : 'home'
  );
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState(Store.getTheme());

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    Store.setTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleLogin = (u: User) => {
    setUser(u);
    Store.setCurrentUser(u);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    Store.setCurrentUser(null);
    setCurrentView('home');
  };

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium">
            Loading Gurukul...
          </p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    // 🔹 If NOT logged in
    if (!user) {
      switch (currentView) {
        case 'auth-student':
          return (
            <AuthPage
              role="STUDENT"
              onLogin={handleLogin}
              onBack={() => setCurrentView('home')}
            />
          );

        case 'auth-teacher':
          return (
            <AuthPage
              role="TEACHER"
              onLogin={handleLogin}
              onBack={() => setCurrentView('home')}
            />
          );

        default:
          return <LandingPage onNavigate={setCurrentView} />;
      }
    }

    // 🔹 If logged in
    switch (currentView) {
      case 'home':
        return <LandingPage onNavigate={setCurrentView} />;

      case 'dashboard':
        return <Dashboard user={user} onNavigate={setCurrentView} />;

      case 'lectures':
        return <LecturesPage user={user} />;

      case 'tests':
        return <TestsPage user={user} />;

      case 'attendance':
        return <AttendancePage user={user} />;

      case 'notifications':
        return <NotificationsPage user={user} />;

      case 'profile':
        return <ProfilePage user={user} onUpdate={setUser} />;

      default:
        return <Dashboard user={user} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      <Navbar
        user={user}
        onLogout={handleLogout}
        onNavigate={setCurrentView}
        currentView={currentView}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 pb-20 md:pb-0">
        {renderContent()}
      </main>

      {/* Student AI Assistant Overlay */}
      {user && user.role === 'STUDENT' && <AIScholar />}

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t dark:border-slate-800 p-4 text-center text-slate-500 dark:text-slate-400 text-sm hidden md:block">
        &copy; {new Date().getFullYear()} Gurukul Classes. Empowering Future Leaders.
      </footer>
    </div>
  );
};

export default App;