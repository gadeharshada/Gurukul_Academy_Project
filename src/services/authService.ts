
const BASE_URL = import.meta.env.VITE_BACKEND_URL || "https://gurukul-academy-backend.onrender.com";

export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
  role: "student" | "teacher";
  category?: string;
}) => {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  // ✅ SAVE TOKEN HERE
  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
};