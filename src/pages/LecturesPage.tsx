const BASE_URL = import.meta.env.VITE_BACKEND_URL || "https://gurukul-academy-backend.onrender.com";

import React, { useState, useEffect } from "react";
import { User, Lecture, ContentCategory } from "../types";
import { Plus, X, Trash2 } from "lucide-react";

interface LecturesPageProps {
  user: User;
}

const LecturesPage: React.FC<LecturesPageProps> = ({ user }) => {
  const [allLectures, setLectures] = useState<Lecture[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [search, setSearch] = useState("");
  const [activeSubject, setActiveSubject] = useState("All");
  const [loading, setLoading] = useState(false);

  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subject: "physics",
    category: "11th",
  
  });

  const isTeacher = user?.role?.toLowerCase() === "teacher";

  const getToken = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
      return null;
    }
    return token;
  };

  useEffect(() => {
    const fetchLectures = async () => {
      const token = getToken();
      if (!token) return;

      setLoading(true);
      try {
        const res = await fetch(`${BASE_URL}/api/lectures`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        const data = await res.json();
        setLectures(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLectures();
  }, []);

  const filteredLectures = allLectures.filter((l) => {
    const matchesSearch =
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.subject.toLowerCase().includes(search.toLowerCase());

    const matchesSubject =
      activeSubject === "All" || l.subject === activeSubject;

    return matchesSearch && matchesSubject;
  });

  const handleFileChange = (file: File) => {
    setVideoFile(file);
    const previewURL = URL.createObjectURL(file);
    setVideoPreview(previewURL);
  };

  const handleAddLecture = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = getToken();
    if (!token || !videoFile) return;

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("subject", formData.subject);
    formDataToSend.append("category", formData.category);
    // formDataToSend.append("classLevel", formData.classLevel);
    formDataToSend.append("video", videoFile);

    formDataToSend.append("uploadedBy", String(user._id));

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${BASE_URL}/api/lectures`);
    xhr.setRequestHeader("Authorization", `Bearer ${token}`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status === 201) {
        const data = JSON.parse(xhr.responseText);
        setLectures((prev) => [...prev, data]);
        setShowAddModal(false);
        setUploadProgress(0);
        setVideoFile(null);
        setVideoPreview(null);
      }
    };

    xhr.send(formDataToSend);

  };

  const handleDelete = async (id: string) => {
  const token = getToken();
  if (!token) return;

  if (!window.confirm("Delete this lecture?")) return;

  try {
    const res = await fetch(`${BASE_URL}/api/lectures/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) {
      const data = await res.json();
      alert(data.message || "Delete failed");
      return;
    }

    setLectures((prev) => prev.filter((l) => l._id !== id));

  } catch (error) {
    console.error(error);
    alert("Something went wrong while deleting lecture");
  }
};
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Video Lectures
        </h1>

        {isTeacher && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-xl flex items-center shadow-md transition"
          >
            <Plus size={18} className="mr-2" />
            Publish Lesson
          </button>
        )}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search lectures..."
        className="w-full mb-8 p-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-800 text-slate-900 dark:text-white transition"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Grid */}
      {loading ? (
        <p className="text-slate-500 dark:text-slate-400">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredLectures.map((lecture) => (
            <div
              key={lecture._id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl p-5"
            >
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">
                {lecture.title}
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                {lecture.description}
              </p>

              <video
                controls
                preload="metadata"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700"
              >
                <source
                  src={`${BASE_URL}${lecture.videoUrl}`}
                  type="video/mp4"
                />
              </video>

              {isTeacher && (
                <button
                  onClick={() => handleDelete(String(lecture._id))}
                  className="mt-4 text-red-600 hover:text-red-700 dark:hover:text-red-400 flex items-center text-sm font-medium transition"
                >
                  <Trash2 size={16} className="mr-1" />
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800">

            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Publish Lecture
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-500 hover:text-red-500 transition"
              >
                <X size={22} />
              </button>
            </div>

            {/* Scrollable Form Section */}
            <div className="overflow-y-auto px-6 py-6 space-y-4">

              <form onSubmit={handleAddLecture} className="space-y-4">

                <input
                  type="text"
                  placeholder="Lecture Title"
                  className="w-full p-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-800 text-slate-900 dark:text-white"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />

                <textarea
                  placeholder="Lecture Description"
                  className="w-full p-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-800 text-slate-900 dark:text-white"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                />

                <select
                  className="w-full p-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                >
                  <option value="physics">Physics</option>
                  <option value="chemistry">Chemistry</option>
                  <option value="mathematics">Mathematics</option>
                  <option value="biology">Biology</option>
                </select>

                <select
                  className="w-full p-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value as ContentCategory
                    })
                  }
                >
                  <option value="11th">11th</option>
                  <option value="12th">12th</option>
                  <option value="NEET">NEET</option>
                  <option value="JEE">JEE</option>
                  <option value="MHTCET">MHTCET</option>
                </select>

                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) =>
                    e.target.files && handleFileChange(e.target.files[0])
                  }
                  required
                />

                {videoPreview && (
                  <video
                    src={videoPreview}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700"
                    controls
                  />
                )}

                {uploadProgress > 0 && (
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                    <div
                      className="bg-blue-900 h-3 rounded-full transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                )}

                {/* Sticky Footer Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-xl font-bold shadow transition"
                  >
                    Publish Lecture
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LecturesPage;