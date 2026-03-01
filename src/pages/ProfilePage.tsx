import React, { useState } from 'react';
import { User } from '../types';
import { Store } from '../store';
import { User as UserIcon, Camera, Save, Mail, Phone, Book } from 'lucide-react';

interface ProfilePageProps {
  user: User;
  onUpdate: (user: User) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    grade: user.grade || '',
    targetExam: user.targetExam || '',
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedUser = { ...user, ...formData };
    Store.saveUser(updatedUser);
    Store.setCurrentUser(updatedUser);
    onUpdate(updatedUser);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  // ✅ Premium Input Style (Light + Dark Mode Perfect)
  const inputStyle =
    "w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 " +
    "bg-white dark:bg-slate-800 " +
    "text-slate-900 dark:text-white " +
    "placeholder:text-slate-400 dark:placeholder:text-slate-500 " +
    "focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all duration-200";

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">

        {/* Top Banner */}
        <div className="h-32 bg-gradient-to-r from-amber-500 to-orange-500"></div>

        <div className="px-8 pb-8">

          {/* Avatar Section */}
          <div className="relative -mt-16 mb-8 flex items-end space-x-6">
            <div className="relative group">
              <div className="w-32 h-32 rounded-3xl 
                              bg-slate-100 dark:bg-slate-800 
                              border-4 border-white dark:border-slate-900 
                              shadow-lg overflow-hidden 
                              flex items-center justify-center 
                              text-4xl font-bold 
                              text-amber-600 dark:text-amber-400">
                {user.avatar ? (
                  <img src={user.avatar} className="w-full h-full object-cover" />
                ) : (
                  user.name?.charAt(0)?.toUpperCase()
                )}
              </div>

              <button className="absolute bottom-2 right-2 p-2 
                                bg-slate-900 dark:bg-slate-700 
                                text-white rounded-xl shadow-lg 
                                hover:scale-110 transition cursor-not-allowed opacity-50">
                <Camera size={18} />
              </button>
            </div>

            <div className="pb-4">
              <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
                {user.name}
              </h1>

              {user.role === 'TEACHER' ? (
                <p className="text-slate-500 dark:text-slate-400">
                  Faculty Member
                </p>
              ) : user.grade ? (
                <p className="text-slate-500 dark:text-slate-400">
                  Class of {user.grade}
                </p>
              ) : null}
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSave} className="space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Name */}
              <div>
                <label className="flex items-center text-sm font-bold text-slate-600 dark:text-slate-300 mb-2">
                  <UserIcon size={16} className="mr-2" /> Full Name
                </label>
                <input
                  className={inputStyle}
                  value={formData.name}
                  onChange={e =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              {/* Email (Read Only) */}
              <div>
                <label className="flex items-center text-sm font-bold text-slate-600 dark:text-slate-300 mb-2">
                  <Mail size={16} className="mr-2" /> Email Address
                </label>
                <input
                  className="w-full px-4 py-3 rounded-xl 
                             border border-slate-300 dark:border-slate-700 
                             bg-slate-100 dark:bg-slate-700 
                             text-slate-900 dark:text-white
                             cursor-not-allowed"
                  value={formData.email}
                  readOnly
                />
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center text-sm font-bold text-slate-600 dark:text-slate-300 mb-2">
                  <Phone size={16} className="mr-2" /> Phone Number
                </label>
                <input
                  className={inputStyle}
                  value={formData.phone}
                  onChange={e =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+91 00000 00000"
                />
              </div>

              {user.role === 'STUDENT' && (
                <>
                  {/* Grade */}
                  <div>
                    <label className="flex items-center text-sm font-bold text-slate-600 dark:text-slate-300 mb-2">
                      <Book size={16} className="mr-2" /> Grade
                    </label>
                    <select
                      className={inputStyle}
                      value={formData.grade}
                      onChange={e =>
                        setFormData({ ...formData, grade: e.target.value })
                      }
                    >
                      <option value="">Select Class</option>
                      <option value="10">10th Standard</option>
                      <option value="11">11th Standard</option>
                      <option value="12">12th Standard</option>
                    </select>
                  </div>

                  {/* Target Exam */}
                  <div>
                    <label className="flex items-center text-sm font-bold text-slate-600 dark:text-slate-300 mb-2">
                      Target Exam
                    </label>
                    <select
                      className={inputStyle}
                      value={formData.targetExam}
                      onChange={e =>
                        setFormData({ ...formData, targetExam: e.target.value })
                      }
                    >
                      <option value="">Select Exam</option>
                      <option value="JEE">JEE Main & Advanced</option>
                      <option value="NEET">NEET (Medical)</option>
                      <option value="MHTCET">MHTCET</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {/* Save Button */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                type="submit"
                className={`px-8 py-3 rounded-xl font-bold transition flex items-center space-x-2 ${
                  isSaved
                    ? 'bg-emerald-500 text-white'
                    : 'bg-amber-500 hover:bg-amber-600 text-white shadow-lg'
                }`}
              >
                <Save size={20} />
                <span>{isSaved ? 'Details Saved!' : 'Save Changes'}</span>
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;