// src/pages/VirtualClosetDashboard.jsx

import React, { useState, useEffect } from "react";
import { FaPlus, FaHeart } from "react-icons/fa";
import { FiMessageCircle } from "react-icons/fi";
import { MdEco } from "react-icons/md";
import { TbTallymarks } from "react-icons/tb";
import { RiTShirtLine, RiImageLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { getWardrobeItems } from "../services/wardrobeService";

const BACKEND_URL = "http://localhost:5006";

// --- StatCard Component ---
const StatCard = ({ title, value, Icon, iconColorClass, change }) => (
  <div className="p-4 bg-white rounded-xl shadow-md flex items-center justify-between">
    <div className="flex items-center space-x-4">
      <div className={`p-3 rounded-full ${iconColorClass} text-white`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
    {change && (
      <div
        className={`flex items-center text-xs font-semibold ${
          change.includes("+") ? "text-green-500" : "text-red-500"
        }`}
      >
        {change}
      </div>
    )}
  </div>
);

// --- ImageCard Component ---
const ImageCard = ({ item }) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [item.imageUrl]);

  return (
    <div className="rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition">
      {imageError || !item.imageUrl ? (
        <div className="w-full h-48 bg-gray-200 flex flex-col items-center justify-center text-gray-500 p-2">
          <RiImageLine className="w-10 h-10 mb-2" />
          <span className="text-xs text-center">Image failed to load</span>
        </div>
      ) : (
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-48 object-cover"
          onError={() => setImageError(true)}
        />
      )}
      <div className="p-2 text-xs text-gray-600">
        <p className="font-semibold leading-tight">{item.name}</p>
        <p className="text-gray-400">{item.category}</p>
      </div>
    </div>
  );
};

export default function VirtualClosetDashboard() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  const ACCENT_COLOR_CLASS = "text-rose-600";
  const LIGHT_GRADIENT_START = "from-fuchsia-400";
  const LIGHT_GRADIENT_END = "to-pink-500";

  // --- Fetch items with same URL fix as Wardrobe ---
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getWardrobeItems();

        const updated = data.map((item) => ({
          ...item,
          imageUrl: item.imageUrl.startsWith("http")
            ? item.imageUrl
            : BACKEND_URL + item.imageUrl,
        }));

        setItems(updated);
      } catch (err) {
        console.error("Failed to fetch wardrobe items:", err);
      }
    };

    fetchItems();
  }, []);

  const totalItems = items.length;
  const totalFavorites = items.filter((i) => i.isFavorite).length;

  // --- ECO STATS ---
  const ecoItems = items.filter(i => i.isSustainable).length;
  const ecoPercentage = totalItems > 0 ? Math.round((ecoItems / totalItems) * 100) : 0;

  // Style DNA colors
  const colorMap = {
    Black: "#000",
    White: "#eaeaea",
    Blue: "#3b82f6",
    Beige: "#eab676",
    Pink: "#ff5ca8",
  };
  const colorLabels = Object.keys(colorMap);

  const styleDNA = colorLabels.map((label) => {
    const count = items.filter(
      (it) => it.color && it.color.toLowerCase() === label.toLowerCase()
    ).length;
    return {
      label,
      color: colorMap[label],
      value: totalItems > 0 ? Math.round((count / totalItems) * 100) : 0,
      count,
    };
  });

  const dashboardStats = [
    {
      title: "Wardrobe Items",
      value: `${totalItems} pieces`,
      Icon: RiTShirtLine,
      iconColorClass: "bg-purple-500",
    },
    {
      title: "Saved Outfits",
      value: `${totalFavorites} looks`,
      Icon: FaHeart,
      iconColorClass: "bg-rose-500",
    },
    {
      title: "Eco Score",
      value: "Excellent",
      Icon: MdEco,
      iconColorClass: "bg-green-500",
    },
    {
      title: "Cost Per Wear",
      value: totalItems > 0 ? `£${(20 / totalItems).toFixed(2)} AVG` : "£0.00",
      Icon: TbTallymarks,
      iconColorClass: "bg-blue-500",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fef7f7] p-6 space-y-6 font-serif">
      {/* HERO */}
      <section
        className={`relative rounded-2xl p-8 bg-gradient-to-r ${LIGHT_GRADIENT_START} ${LIGHT_GRADIENT_END} shadow-xl`}
      >
        <h2 className="text-3xl font-bold text-white mb-2">
          Welcome back, Aarya 👋
        </h2>

        <p className="text-md text-white/90 mb-4 max-w-lg">
          Your style is looking incredible! You’ve worn <b>{totalItems}</b> different items this month.
        </p>

        <div className="mt-4 flex gap-3">
          <button
            onClick={() => navigate("/chat")}
            className="bg-white text-rose-600 font-medium text-sm px-6 py-3 rounded-xl shadow-lg hover:bg-gray-100 transition"
          >
            Get Outfit Ideas
          </button>
        </div>
      </section>

      {/* STAT CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </section>

      {/* Recent Outfits */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-xl shadow-sm lg:col-span-2">
          <h3 className="font-semibold text-gray-700 mb-3 flex justify-between items-center">
            Recent Outfits
            <button className="text-sm font-medium text-gray-500 hover:text-rose-600">
              View All →
            </button>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {items.slice(0, 4).map((item, i) => (
              <ImageCard key={item._id || i} item={item} />
            ))}
          </div>
        </div>

        {/* Quick Planner */}
        <div className="space-y-6">
          <div className="p-6 bg-white rounded-xl shadow-sm">
            <h3 className="font-semibold text-gray-700">🗓️ Quick Planner</h3>
            <p className="text-sm text-gray-500 mt-2">
              Plan your outfits for the next week and reduce decision fatigue!
            </p>
            <button className="w-full mt-4 p-2 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition">
              Open Planner
            </button>
          </div>
        </div>
      </section>

      {/* Style DNA + Quick Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Style DNA */}
        <div className="lg:col-span-2 p-6 bg-white rounded-xl shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-700">🎨 Your Style DNA</h3>
          <p className="text-sm text-gray-500">
            Your most dominant wardrobe colors.
          </p>

          <div className="space-y-4">
            {styleDNA.map((c) => (
              <div key={c.label} className="space-y-1">
                <div className="flex justify-between text-sm text-gray-600">
                  <span className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full block border"
                      style={{
                        backgroundColor: c.color,
                        borderColor:
                          c.label.toLowerCase() === "white" ||
                          c.label.toLowerCase() === "beige"
                            ? "#ddd"
                            : "transparent",
                      }}
                    />
                    <span>
                      {c.label} ({c.count} items)
                    </span>
                  </span>
                  <span>{c.value}%</span>
                </div>

                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-2 bg-rose-500"
                    style={{ width: `${c.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 bg-white rounded-xl shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-700 mb-2">Quick Actions</h3>

          <div className="space-y-2">
            <button className="w-full p-3 rounded-xl bg-rose-50 flex items-center gap-3 shadow-sm hover:bg-rose-100 transition">
              <FaPlus className={ACCENT_COLOR_CLASS + " text-lg"} />
              <div className="text-left">
                <div className="font-semibold text-gray-700">
                  Add New Item
                </div>
                <div className="text-xs text-gray-500">Expand your wardrobe</div>
              </div>
            </button>

            <button
              onClick={() => navigate("/chat")}
              className="w-full p-3 rounded-xl bg-blue-50 flex items-center gap-3 shadow-sm hover:bg-blue-100 transition"
            >
              <FiMessageCircle className="text-blue-500 text-lg" />
              <div className="text-left">
                <div className="font-semibold text-gray-700">
                  Ask CLO Assistant
                </div>
                <div className="text-xs text-gray-500">
                  Get outfit suggestions
                </div>
              </div>
            </button>

            {/* ECO CHALLENGE */}
            <div className="w-full p-3 rounded-xl bg-green-50 flex flex-col gap-2 shadow-sm transition">
              <div className="flex items-center gap-3">
                <MdEco className="text-green-600 text-lg" />
                <div className="text-left">
                  <div className="font-semibold text-gray-700">Eco Challenge</div>
                  <div className="text-xs text-gray-500">Track your impact</div>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="w-full h-2 bg-green-200 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-2 bg-green-600"
                  style={{ width: `${ecoPercentage}%` }}
                ></div>
              </div>
              <div className="text-xs text-green-700 font-semibold mt-1">
                {ecoItems}/{totalItems} items eco-friendly ({ecoPercentage}%)
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
