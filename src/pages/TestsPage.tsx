
import React, { useState } from 'react';
import { User, Test, ContentCategory } from '../types.ts';
import { Store } from '../store.tsx';
import { ClipboardCheck, Plus, Clock, FileText, PlayCircle } from 'lucide-react';

interface TestsPageProps {
  user: User;
}

const TestsPage: React.FC<TestsPageProps> = async ({ user }) => {
  const [allTests, setTests] = useState<Test[]>(await Store.getTests());
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    subject: 'Physics',
    category: '12th' as ContentCategory,
    duration: '60 mins',
    totalQuestions: 30,
    testUrl: ''
  });

  const isTeacher = user.role === 'TEACHER';

  // Content Filtering Logic
  const filteredTests = isTeacher 
    ? allTests 
    : allTests.filter(t => {
        if (user.grade === '10') return t.category === '10th';
        if (user.grade === '11') return t.category === '11th';
        if (user.grade === '12') return t.category === user.targetExam || t.category === '12th';
        return false;
      });

  const handleAddTest = async (e: React.FormEvent) => {
    e.preventDefault();
    const newTest: Test = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      // category: ''
    };
    Store.addTest(newTest);
    setTests(await Store.getTests());
    setShowAddModal(false);
    setFormData({ title: '', subject: 'Physics', category: '12th', duration: '60 mins', totalQuestions: 30, testUrl: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-slate-800 dark:text-white">Mock Tests</h1>
          <p className="text-slate-500 dark:text-slate-400">
            {isTeacher ? 'Assessment Portal' : `Scheduled tests for ${user.grade === '12' ? user.targetExam : user.grade + 'th Standard'}`}
          </p>
        </div>

        {isTeacher && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-6 py-3 rounded-xl transition shadow-lg flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Create New Test</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTests.map((test) => (
          <div key={test.id} className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all border-l-4 border-l-amber-500">
            <div className="flex justify-between items-start mb-6">
              <div className="flex flex-col space-y-1">
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-black uppercase px-2 py-1 rounded w-fit">
                  {test.subject}
                </span>
                <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-500 text-[9px] font-black uppercase px-2 py-1 rounded w-fit">
                  {test.category}
                </span>
              </div>
              <div className="text-amber-500">
                <ClipboardCheck size={28} />
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6">{test.title}</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-sm">
                <Clock size={16} />
                <span>{test.duration}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-sm">
                <FileText size={16} />
                <span>{test.totalQuestions} Qs</span>
              </div>
            </div>

            <button className="w-full bg-slate-900 dark:bg-slate-800 text-white font-bold py-3 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-700 transition flex items-center justify-center space-x-2">
              <PlayCircle size={20} />
              <span>{isTeacher ? 'Preview Test' : 'Start Assessment'}</span>
            </button>
          </div>
        ))}

        {filteredTests.length === 0 && (
          <div className="col-span-full py-20 text-center text-slate-400 dark:text-slate-600">
            <ClipboardCheck size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-lg">No tests currently available for your profile.</p>
          </div>
        )}
      </div>

      {/* Add Test Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-6 dark:text-white">Create New Test</h2>
              <form onSubmit={handleAddTest} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1 dark:text-slate-400">Test Title</label>
                  <input required className="w-full px-4 py-3 rounded-xl border dark:border-slate-800 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-amber-500" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="JEE Main Mock Test #04" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 dark:text-slate-400">Subject</label>
                    <select className="w-full px-4 py-3 rounded-xl border dark:border-slate-800 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-amber-500" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}>
                      <option>Physics</option>
                      <option>Chemistry</option>
                      <option>Mathematics</option>
                      <option>Biology</option>
                      <option>Full Syllabus</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 dark:text-slate-400">Target Category</label>
                    <select className="w-full px-4 py-3 rounded-xl border dark:border-slate-800 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-amber-500" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as ContentCategory})}>
                      <option value="10th">10th Standard</option>
                      <option value="11th">11th Standard</option>
                      <option value="12th">12th Standard</option>
                      <option value="JEE">JEE</option>
                      <option value="NEET">NEET</option>
                      <option value="MHTCET">MHTCET</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 dark:text-slate-400">Duration</label>
                    <input required className="w-full px-4 py-3 rounded-xl border dark:border-slate-800 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-amber-500" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} placeholder="180 mins" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 dark:text-slate-400">No. of Questions</label>
                    <input required type="number" className="w-full px-4 py-3 rounded-xl border dark:border-slate-800 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-amber-500" value={formData.totalQuestions} onChange={e => setFormData({...formData, totalQuestions: parseInt(e.target.value)})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 dark:text-slate-400">Test URL</label>
                  <input required className="w-full px-4 py-3 rounded-xl border dark:border-slate-800 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-amber-500" value={formData.testUrl} onChange={e => setFormData({...formData, testUrl: e.target.value})} placeholder="Platform Link" />
                </div>
                <div className="flex space-x-4 mt-8">
                  <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 rounded-xl border dark:border-slate-800 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition">Cancel</button>
                  <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-amber-500 text-white font-bold hover:bg-amber-600 transition shadow-lg">Create Test</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestsPage;
