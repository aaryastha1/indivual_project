import { useState } from "react";
import { registerUser } from "../services/userService";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Register = () => {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      toast.success("Registration Successful!");
      setTimeout(() => nav("/login"), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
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

      {/* Register Form Container (Reduced padding p-8) */}
      <div className="relative z-10 w-full max-w-sm p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl">
        
        {/* Logo (Smaller text-xl, Rose color) */}
        <div className="text-center mb-5">
          <h1 className="text-xl font-bold text-rose-600 tracking-wide">
            CLO-ASSISTANT
          </h1>
        </div>

        {/* Form Header (Smaller text-xl) */}
        <h2 className="text-xl font-extrabold text-center text-gray-900 mb-5">
          Create Account
        </h2>

        {/* Form Inputs (Reduced padding p-2, smaller gap-3, Rose focus color) */}
        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 placeholder-gray-400"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 placeholder-gray-400"
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={form.phoneNumber}
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            className="w-full p-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 placeholder-gray-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full p-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 placeholder-gray-400"
          />

          {/* Smaller button with Rose/Pink gradient (py-2 instead of py-3) */}
          <button
            onClick={handleSubmit}
            className="w-full py-2 mt-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:scale-[1.02] hover:shadow-xl transition-transform duration-300"
          >
            Register
          </button>
        </div>

        {/* Link text in Rose color */}
        <p className="text-center mt-3 text-gray-700 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-rose-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />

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

export default Register;