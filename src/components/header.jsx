// src/components/Header.jsx
import React from "react";
import { FiUser } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";

const ACCENT_COLOR_CLASS = "text-rose-600";
const ACCENT_BG_CLASS = "bg-rose-600";

const Header = ({ onAddClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", route: "/dashboard" }, // Home now points to dashboard
    { label: "Chat", route: "/chat" },
    { label: "Wardrobe", route: "/wardrobe" },
    { label: "Outfits", route: "/outfits" },
    // { label: "Impact", route: "/impact" },
  ];

  return (
    <header className="w-full flex items-center justify-between mb-6">
      {/* Logo + Title */}
      <div className="flex items-center gap-2">
        <div className={`w-8 h-8 flex items-center justify-center rounded-lg ${ACCENT_BG_CLASS} text-white font-bold text-lg shadow-sm`}>
          C
        </div>
        <div className="flex flex-col">
          <div className="text-lg font-bold text-gray-800 leading-none">CLO Assistant</div>
          <p className="text-xs text-gray-400 leading-none">Hi! What can I do?</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-6 font-medium text-gray-600">
        {navItems.map((item) => {
          const isActive = location.pathname === item.route;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.route)}
              className={`px-3 py-1 rounded-lg transition ${
                isActive 
                  ? `${ACCENT_COLOR_CLASS} font-semibold border-b-2 border-rose-600`
                  : "hover:text-rose-600"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* User Avatar */}
      <div className="flex items-center">
        <div
          className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full text-gray-600 cursor-pointer"
          onClick={onAddClick}
        >
          <FiUser className="text-xl" />
        </div>
      </div>
    </header>
  );
};

export default Header;
