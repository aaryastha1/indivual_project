import { useState } from "react";
import { loginUser } from "../services/userService";
import useAuth from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const nav = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      login(res.data.data, res.data.token);
      nav("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Sliding Background */}
      <div
        className="absolute top-0 left-0 w-[200%] h-full bg-cover bg-center animate-slide-background"
        style={{ backgroundImage: "url('/photoo.png')" }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

      {/* Login Form Container (Reduced padding p-8) */}
      <div className="relative z-10 w-full max-w-sm p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl">
        {/* Logo (Smaller text-xl, Rose color) */}
        <div className="text-center mb-5">
          <h1 className="text-xl font-bold text-rose-600 tracking-wide">
            CLO-ASSISTANT
          </h1>
        </div>

        {/* Form Header (Smaller text-xl) */}
        <h2 className="text-xl font-extrabold text-center text-gray-900 mb-5">
          Welcome Back
        </h2>

        {/* Inputs and Button (Reduced padding p-2, smaller gap-3, Rose focus color) */}
        <div className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent placeholder-gray-400 transition duration-300"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full p-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent placeholder-gray-400 transition duration-300"
          />

          {/* Smaller button with Rose/Pink gradient (py-2 instead of py-3) */}
          <button
            onClick={handleSubmit}
            className="w-full py-2 mt-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:scale-[1.02] hover:shadow-xl transition-transform duration-300"
          >
            Login
          </button>
        </div>

        <p className="text-center mt-3 text-gray-700 text-sm">
          Don’t have an account?{" "}
          {/* Register link in Rose color */}
          <Link to="/register" className="text-rose-600 font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>

      {/* Tailwind Animation */}
      <style>{`
          @keyframes slide-bg {
            0% { transform: translateX(0) perspective(1000px) rotateY(0deg); }
            50% { transform: translateX(-50%) perspective(1000px) rotateY(3deg); }
            100% { transform: translateX(0) perspective(1000px) rotateY(0deg); }
          }
          .animate-slide-background {
            animation: slide-bg 40s linear infinite;
          }
        `}</style>
    </div>
  );
};

export default Login;