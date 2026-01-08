// src/pages/Outfits.jsx
import React, { useState, useEffect } from "react";

// Load outfits from localStorage or start empty
const loadSavedOutfits = () => {
  const saved = localStorage.getItem("savedOutfits");
  return saved ? JSON.parse(saved) : [];
};

// OutfitCard Component
const OutfitCard = ({ outfit }) => (
  <div className="bg-white border rounded-xl shadow-md p-4 w-full max-w-sm">
    <div className="flex justify-between items-start mb-3">
      <div>
        <h3 className="font-bold text-lg leading-tight">{outfit.name}</h3>
        <p className={`text-xs font-medium mt-0.5 ${
          outfit.category === "Casual"
            ? "text-purple-600"
            : outfit.category === "Work"
            ? "text-blue-600"
            : outfit.category === "Evening"
            ? "text-fuchsia-600"
            : "text-green-600"
        }`}>
          {outfit.category} | {outfit.date}
        </p>
      </div>
    </div>

    <div className="flex space-x-2">
      {outfit.items.map((item, i) => (
        <div key={i} className="text-center flex-shrink-0 w-1/3">
          <div className="h-24 w-full rounded-md mx-auto overflow-hidden border">
            <img
              src={item.imageUrl || "https://via.placeholder.com/100/f0f0f0?text=CLO"}
              alt={item.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/100/f0f0f0?text=CLO"; }}
            />
          </div>
          <p className="text-xs font-medium text-gray-700 mt-1">{item.type}</p>
        </div>
      ))}
    </div>
  </div>
);

const Outfits = () => {
  const [savedOutfits, setSavedOutfits] = useState(loadSavedOutfits());

  // Make function globally available for Chat.jsx
  useEffect(() => {
    window.saveOutfitFromChat = (name, category, items) => {
      const date = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      const newOutfit = { name, category, date, items };
      setSavedOutfits(prev => {
        const updated = [newOutfit, ...prev];
        localStorage.setItem("savedOutfits", JSON.stringify(updated));
        return updated;
      });
    };
  }, []);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Outfit Planner</h1>
      </div>

      {/* Saved Outfits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {savedOutfits.length > 0 ? (
          savedOutfits.map((outfit, idx) => <OutfitCard key={idx} outfit={outfit} />)
        ) : (
          <p className="text-gray-500 col-span-full text-center mt-10">No outfits saved yet. Start chatting with StyleMate AI to save some!</p>
        )}
      </div>
    </div>
  );
};

export default Outfits;
