
import React from 'react';
import { User } from '../types.ts';
import { Store } from '../store.tsx';
import { 
  BookOpen, 
  ClipboardCheck, 
  Users, 
  TrendingUp, 
  Award,
  Video,
  Bell,
  ChevronRight,
  ArrowUpRight,
  Target,
  Plus,
  Calendar,
  Zap
} from 'lucide-react';
import { 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';

interface DashboardProps {
  user: User;
  onNavigate: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const allLectures = Store.getLectures();
  const notifications = Store.getNotifications().slice(0, 4);
  const isTeacher = user.role === 'TEACHER';

  // Fixed filtering logic to ensure it's always an array and doesn't conflict with TS
  const lectures = isTeacher 
    ? allLectures 
    : allLectures.filter(l => {
        if (user.grade === '10') return l.category === '10th';
        if (user.grade === '11') return l.category === '11th';
        if (user.grade === '12') return l.category === user.targetExam || l.category === '12th';
        return false;
      });

  const performanceData = [
    { name: 'Jan', score: 65, avg: 60 },
    { name: 'Feb', score: 72, avg: 62 },
    { name: 'Mar', score: 85, avg: 65 },
    { name: 'Apr', score: 78, avg: 68 },
    { name: 'May', score: 92, avg: 70 },
    { name: 'Jun', score: 88, avg: 72 },
  ];

  const isDarkMode = document.documentElement.classList.contains('dark');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 fade-in">
      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="flex-1">
          <div className="flex items-center space-x-2 text-amber-500 font-bold text-sm uppercase tracking-widest mb-2">
            <div className="w-8 h-[2px] bg-amber-500"></div>
            <span>Academic Excellence</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-black text-slate-900 dark:text-white leading-tight">
            Welcome to the <span className="text-amber-500">Gurukul Academy</span>, {user.name.split(' ')[0]}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
            {isTeacher 
              ? 'Inspiring the next generation of scholars and leaders.' 
              : `Your journey towards ${user.targetExam || user.grade + 'th Boards'} excellence continues today.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="px-5 py-3 bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-2xl shadow-sm text-sm font-bold flex items-center group cursor-default">
            <Calendar size={18} className="mr-2 text-amber-500 group-hover:scale-110 transition-transform" />
            <span className="text-slate-700 dark:text-slate-200">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' })}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: isTeacher ? 'Active Batches' : 'Hours Studied', value: isTeacher ? '-' : '-', icon: <Zap />, color: 'amber' },
          { label: isTeacher ? 'Submissions' : 'Test Accuracy', value: isTeacher ? '-' : '-', icon: <Target />, color: 'emerald' },
          { label: 'Academy Rank', value: '-', icon: <TrendingUp />, color: 'blue' },
          { label: 'Scholar Points', value: '-', icon: <Award />, color: 'purple' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-2xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 group-hover:rotate-6 transition-transform`}>
                {React.cloneElement(stat.icon as React.ReactElement<any>, { size: 24 })}
              </div>
              <div className="flex items-center text-[10px] font-black text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full">
                <ArrowUpRight size={10} className="mr-0.5" /> _%
              </div>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">{stat.label}</div>
              <div className="text-3xl font-black text-slate-900 dark:text-white">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* Main Chart Card */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
              <h3 className="text-2xl font-serif font-bold dark:text-white flex items-center">
                <div className="w-2 h-8 bg-amber-500 rounded-full mr-3"></div>
                {isTeacher ? 'Batch Performance Trend' : 'Your Learning Progress'}
              </h3>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <button className="px-4 py-1.5 text-xs font-bold bg-white dark:bg-slate-700 shadow-sm rounded-lg">Score</button>
                <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-700">Activity</button>
              </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#1e293b" : "#f1f5f9"} />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: isDarkMode ? '#64748b' : '#94a3b8', fontSize: 12, fontWeight: 600 }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: isDarkMode ? '#64748b' : '#94a3b8', fontSize: 12, fontWeight: 600 }} 
                  />
                  <Tooltip 
                    cursor={{ stroke: '#f59e0b', strokeWidth: 2 }}
                    contentStyle={{ 
                      borderRadius: '24px', 
                      border: 'none', 
                      boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
                      backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
                      color: isDarkMode ? '#f1f5f9' : '#0f172a',
                      padding: '16px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#f59e0b" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recently Added Lectures */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-serif font-bold dark:text-white">Recent Lessons</h3>
              <button 
                onClick={() => onNavigate('lectures')} 
                className="group text-amber-600 hover:text-amber-700 px-4 py-2 rounded-xl transition-all font-black text-sm uppercase tracking-wider flex items-center"
              >
                View Library <ChevronRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="space-y-4">
              {lectures.length > 0 ? lectures.slice(0, 4).map((lecture: { id: React.Key | null | undefined; title: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; subject: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; createdAt: string | number | Date; }) => (
                <div 
                  key={lecture.id} 
                  onClick={() => onNavigate('lectures')}
                  className="group p-5 rounded-3xl border border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer flex items-center space-x-4"
                >
                  <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                    <Video size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 truncate group-hover:text-amber-600 transition-colors">{lecture.title}</h4>
                    <div className="flex items-center mt-1 space-x-2">
                      <span className="text-[10px] font-black uppercase bg-slate-900 dark:bg-slate-700 text-white px-2 py-0.5 rounded-full">{lecture.subject}</span>
                      <span className="text-[10px] text-slate-400 font-bold">{new Date(lecture.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="py-12 text-center text-slate-400 font-medium bg-slate-50 dark:bg-slate-800/50 rounded-3xl">
                  Lectures have been uploaded go to the Lectures section.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-10">
          {/* Quick Actions Card */}
          <div className={`${isTeacher ? 'bg-slate-900 dark:bg-slate-900' : 'bg-amber-500'} rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden group`}>
             <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-white/10 rounded-full blur-[80px] pointer-events-none group-hover:scale-110 transition-transform duration-700"></div>
             <h3 className={`text-xl font-serif font-bold mb-6 ${isTeacher ? 'text-amber-400' : 'text-slate-950'}`}>Quick Tasks</h3>
             <div className="space-y-3 relative z-10">
               {isTeacher ? (
                 <>
                   <button onClick={() => onNavigate('lectures')} className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-2xl transition flex items-center justify-center space-x-3 backdrop-blur-md">
                     <Plus size={20} className="text-amber-400" />
                     <span>Publish Lecture</span>
                   </button>
                   <button onClick={() => onNavigate('tests')} className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-2xl transition flex items-center justify-center space-x-3 backdrop-blur-md">
                     <ClipboardCheck size={20} className="text-amber-400" />
                     <span>Schedule Test</span>
                   </button>
                   <button onClick={() => onNavigate('attendance')} className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-4 rounded-2xl transition flex items-center justify-center space-x-3 shadow-lg shadow-amber-500/20">
                     <Users size={20} />
                     <span>Mark Attendance</span>
                   </button>
                 </>
               ) : (
                 <>
                   <button onClick={() => onNavigate('tests')} className="w-full bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-2xl transition flex items-center justify-center space-x-3 shadow-xl">
                     <PlayCircle size={20} />
                     <span>Take a Mock Test</span>
                   </button>
                   <button onClick={() => onNavigate('lectures')} className="w-full bg-white hover:bg-slate-50 text-slate-900 font-bold py-4 rounded-2xl transition flex items-center justify-center space-x-3">
                     <BookOpen size={20} />
                     <span>Study Notes</span>
                   </button>
                 </>
               )}
             </div>
          </div>

          {/* Announcements Card */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-bold dark:text-white">Announcements</h3>
              <Bell size={20} className="text-amber-500" />
            </div>
            <div className="space-y-6">
              {notifications.length > 0 ? notifications.map((notif: { id: React.Key | null | undefined; title: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; message: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; teacherName: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; }) => (
                <div key={notif.id} className="relative pl-6 border-l-2 border-slate-100 dark:border-slate-800 hover:border-amber-500 transition-colors py-1 group">
                  <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-amber-500 ring-4 ring-white dark:ring-slate-900"></div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-amber-600 transition-colors">{notif.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{notif.message}</p>
                  <span className="text-[10px] text-slate-400 font-bold mt-2 block uppercase tracking-tight">Prof. {notif.teacherName}</span>
                </div>
              )) : (
                <div className="text-center py-6 text-slate-400 text-sm italic">
                  go to notification section.
                </div>
              )}
              <button 
                onClick={() => onNavigate('notifications')}
                className="w-full py-3 rounded-2xl border-2 border-dashed border-slate-100 dark:border-slate-800 text-slate-400 hover:text-amber-500 hover:border-amber-500 transition-all font-bold text-xs uppercase"
              >
                View All Bulletins
              </button>
            </div>
          </div>

          {/* Motivation Quote */}
          <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-slate-50 to-amber-50/30 dark:from-slate-800/50 dark:to-amber-900/10 border border-slate-100 dark:border-slate-800 text-center">
             <div className="text-amber-500 mb-4 flex justify-center">
               <Award size={32} />
             </div>
             <p className="text-slate-700 dark:text-slate-300 font-serif italic text-lg leading-relaxed">
               "Education is the most powerful weapon which you can use to change the world."
             </p>
             <div className="mt-4 text-xs font-black uppercase tracking-widest text-slate-400">
               Nelson Mandela
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper for play icon
const PlayCircle = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
  </svg>
);

export default Dashboard;
