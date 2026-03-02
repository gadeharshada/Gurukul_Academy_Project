import React, { useState, useEffect } from 'react';
import { User, GurukulNotification } from '../types';
import { Bell, Plus, Calendar, Clock, Megaphone, X, Trash2 } from 'lucide-react';

interface NotificationsPageProps {
  user: User;
}

const NotificationsPage: React.FC<NotificationsPageProps> = ({ user }) => {
  const [notifications, setNotifications] = useState<GurukulNotification[]>([]);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'GENERAL' as 'GENERAL' | 'HOLIDAY' | 'TIMING',
    category: ''
  });

  const isTeacher = user.role?.toLowerCase() === 'teacher';

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/notifications/${user.category || ''}`
        );

        const data = await response.json();

        if (data.success) {
          setNotifications(data.data);
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    fetchNotifications();
  }, [user.category]);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/notifications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          title: formData.title,
          message: formData.message,
          type: formData.type,
          category: formData.category
        })
      });

      const data = await response.json();

      if (data.success) {
        setNotifications([data.data, ...notifications]);
        setShowModal(false);
        setFormData({ title: '', message: '', type: 'GENERAL', category: '' });
      }
    } catch (error) {
      console.error("Error posting notification:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this notification?")) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/notifications/${id}`,
        {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      const data = await response.json();

      if (data.success) {
        setNotifications(notifications.filter(notif => notif._id !== id));
      }
    } catch (error) {
      console.error("Error deleting notification:", error);
    }
  };

  const getIcon = (type: GurukulNotification['type']) => {
    switch (type) {
      case 'HOLIDAY': return <Calendar size={24} />;
      case 'TIMING': return <Clock size={24} />;
      default: return <Megaphone size={24} />;
    }
  };

  const getColorClasses = (type: GurukulNotification['type']) => {
    switch (type) {
      case 'HOLIDAY': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
      case 'TIMING': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      default: return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-14 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-300">

      {/* Header */}
      <div className="flex justify-between items-center mb-14">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Class Announcements
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Latest updates from faculty
          </p>
        </div>

        {isTeacher && (
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-md transition"
          >
            <Plus size={20} />
            <span className="font-semibold">Post Bulletin</span>
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-6">
        {notifications.map((notif: any) => (
          <div
            key={notif._id}
            className="flex items-start space-x-6 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${getColorClasses(notif.type)}`}>
              {getIcon(notif.type)}
            </div>

            <div className="flex-1">

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {notif.title}
                  </h3>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    {new Date(notif.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {isTeacher && (
                  <button
                    onClick={() => handleDelete(notif._id)}
                    className="text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>

              <p className="text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                {notif.message}
              </p>

              <div className="mt-4 text-xs text-slate-400 dark:text-slate-500 font-medium">
                Posted by Prof. {notif.teacherName}
              </div>
            </div>
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
            <Bell size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              No notifications yet
            </p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800">

            <div className="flex justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                New Bulletin
              </h2>
              <button onClick={() => setShowModal(false)} className="text-slate-500 hover:text-red-500 transition">
                <X />
              </button>
            </div>

            <form onSubmit={handlePost} className="space-y-4">
              <input
                required
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 text-slate-900 dark:text-white"
                placeholder="Title"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
              />

              <textarea
                required
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 rounded-lg h-28 focus:outline-none focus:ring-2 focus:ring-blue-800 text-slate-900 dark:text-white"
                placeholder="Message"
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
              />

              <input
                className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 text-slate-900 dark:text-white"
                placeholder="Class Level (optional)"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
              />

              <div className="flex space-x-4 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 border border-slate-300 dark:border-slate-700 rounded-lg py-3 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-blue-900 hover:bg-blue-800 text-white rounded-lg py-3 font-semibold transition shadow"
                >
                  Broadcast
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;