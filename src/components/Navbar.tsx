import React, { useState } from 'react';
import { User } from '../types';
import {
  BookOpen,
  ClipboardCheck,
  Bell,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  GraduationCap,
  Sun,
  Moon,
  Menu,
  X,
  Home
} from 'lucide-react';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onNavigate: (view: string) => void;
  currentView: string;
  theme: string;
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  user,
  onLogout,
  onNavigate,
  currentView,
  theme,
  onToggleTheme
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = (view: string) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div
            onClick={() => handleNavigate(user ? 'dashboard' : 'home')}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <div className="bg-amber-500 p-2 rounded-lg">
              <GraduationCap className="text-slate-900" size={22} />
            </div>
            <span className="text-xl font-bold text-slate-800 dark:text-white">
              Gurukul Academy
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">

            {!user ? (
              <>
                <button onClick={() => handleNavigate('home')}>Home</button>
                <button onClick={() => handleNavigate('auth-student')}>
                  Student Login
                </button>
                <button onClick={() => handleNavigate('auth-teacher')}>
                  Teacher Portal
                </button>
              </>
            ) : (
              <>
                <button onClick={() => handleNavigate('dashboard')}>
                  Dashboard
                </button>
                <button onClick={() => handleNavigate('lectures')}>
                  Lectures
                </button>
                <button onClick={() => handleNavigate('tests')}>
                  Tests
                </button>
                <button onClick={() => handleNavigate('notifications')}>
                  Notifications
                </button>
                <button onClick={() => handleNavigate('profile')}>
                  Profile
                </button>
                <button onClick={onLogout} className="text-red-500">
                  Logout
                </button>
              </>
            )}

            <button onClick={onToggleTheme}>
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t dark:border-slate-800 px-4 py-4 space-y-4">

          {!user ? (
            <>
              <button
                onClick={() => handleNavigate('home')}
                className="block w-full text-left"
              >
                Home
              </button>

              <button
                onClick={() => handleNavigate('auth-student')}
                className="block w-full text-left"
              >
                Student Login
              </button>

              <button
                onClick={() => handleNavigate('auth-teacher')}
                className="block w-full text-left"
              >
                Teacher Portal
              </button>
            </>
          ) : (
            <>
              <button onClick={() => handleNavigate('dashboard')} className="block w-full text-left">
                Dashboard
              </button>

              <button onClick={() => handleNavigate('lectures')} className="block w-full text-left">
                Lectures
              </button>

              <button onClick={() => handleNavigate('tests')} className="block w-full text-left">
                Tests
              </button>

              <button onClick={() => handleNavigate('notifications')} className="block w-full text-left">
                Notifications
              </button>

              <button onClick={() => handleNavigate('profile')} className="block w-full text-left">
                Profile
              </button>

              <button
                onClick={() => {
                  onLogout();
                  setMobileOpen(false);
                }}
                className="block w-full text-left text-red-500"
              >
                Logout
              </button>
            </>
          )}

          <div className="border-t pt-3">
            <button
              onClick={() => {
                onToggleTheme();
                setMobileOpen(false);
              }}
              className="flex items-center space-x-2"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              <span>Toggle Theme</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;