import React, { useState } from "react";
import { User, Role } from "../types.ts";
import { Store } from "../store.tsx";
import { ArrowLeft, UserCircle, ShieldCheck } from "lucide-react";
import { loginUser, registerUser } from "../services/authService.ts";

interface AuthPageProps {
  role: Role;
  onLogin: (user: User) => void;
  onBack: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ role, onLogin, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    category: "12th",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      let data;

      if (isLogin) {
        data = await loginUser(formData.email, formData.password);
      } else {
        data = await registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: role.toLowerCase() as "student" | "teacher",
          category: role === "STUDENT" ? formData.category : undefined,
        });
      }
      if (!data || !data.token) {
        throw new Error(data?.message || "Authentication failed");
      }

      Store.setToken(data.token);
      Store.setCurrentUser(data.user);

      onLogin(data.user);

    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-6 transition-colors">

      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">

        <div className="h-2 bg-gradient-to-r from-amber-500 to-orange-500"></div>

        <div className="p-10">

          <button
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-amber-600 mb-8 transition"
          >
            <ArrowLeft size={18} className="mr-2" />
            <span className="text-sm font-medium">Back to Home</span>
          </button>

          <div className="text-center mb-10">
            <div
              className={`mx-auto w-20 h-20 rounded-3xl flex items-center justify-center mb-5 shadow-md ${
                role === "STUDENT"
                  ? "bg-amber-100 text-amber-600"
                  : "bg-blue-100 text-blue-600"
              }`}
            >
              {role === "STUDENT" ? (
                <UserCircle size={36} />
              ) : (
                <ShieldCheck size={36} />
              )}
            </div>

            <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">
              {role === "STUDENT" ? "Student" : "Teacher"}{" "}
              {isLogin ? "Login" : "Signup"}
            </h2>

            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
              Gurukul Classes Learning Platform
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  placeholder="Rahul Sharma"
                />
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                Email Address
              </label>

              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                placeholder="name@email.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  required
                  minLength={6}
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all pr-12"
                  placeholder="••••••••"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 hover:text-amber-600 transition"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Class Dropdown */}
            {!isLogin && role === "STUDENT" && (
              <div>
                <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Select Class
                </label>

                <select
                  required
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                >
                  <option value="10th">10th</option>
                  <option value="11th">11th</option>
                  <option value="12th">12th</option>
                  <option value="JEE">JEE</option>
                  <option value="NEET">NEET</option>
                  <option value="MHTCET">MHTCET</option>
                </select>
              </div>
            )}

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl mt-4"
            >
              {loading
                ? "Please wait..."
                : isLogin
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>

          <div className="mt-8 text-center text-slate-600 dark:text-slate-400 text-sm">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-amber-600 font-semibold hover:underline"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AuthPage;