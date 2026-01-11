import React, { useEffect, useState } from "react";

const BACKEND_URL = "http://localhost:5006";

// Outfit Card Component
const OutfitCard = ({ outfit, updateWearDate, deleteOutfit, confirmWear }) => (
  <div className="bg-white border rounded-xl shadow-md p-4 w-full max-w-sm relative hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
    {/* Delete Button */}
    <button
      onClick={() => deleteOutfit(outfit._id)}
      className="absolute top-2 right-2 text-gray-400 hover:text-red-600 text-sm font-bold transition-colors"
    >
      
    </button>

    <div className="mb-3">
      <h3 className="font-bold text-lg text-gray-800">{outfit.name}</h3>

      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        Category: <span className="text-rose-600">{outfit.category}</span>
      </p>

      {outfit.wearDate && (
        <p className="text-xs font-semibold text-green-600 mt-1 flex items-center gap-1">
          📅 Scheduled for: {new Date(outfit.wearDate).toLocaleDateString()}
        </p>
      )}

      {/* Date Picker */}
      <div className="mt-3 bg-gray-50 p-2 rounded-lg border border-gray-100">
        <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">
          Change Wear Date
        </label>
        <input
          type="date"
          className="w-full border rounded px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-rose-400"
          // FIX: The split('T')[0] ensures the YYYY-MM-DD format required to "see" the date in the box
          value={outfit.wearDate ? new Date(outfit.wearDate).toISOString().split('T')[0] : ""}
          onChange={(e) => updateWearDate(outfit._id, e.target.value)}
        />
      </div>
    </div>

    {/* Clothing Items Grid */}
    <div className="grid grid-cols-3 gap-2 mb-4">
      {outfit.items.map((item, i) => {
        const imageSrc = item.imageUrl
          ? item.imageUrl.startsWith("http")
            ? item.imageUrl
            : `${BACKEND_URL}${item.imageUrl}`
          : "https://via.placeholder.com/100/f0f0f0?text=CLO";

        return (
          <div key={i} className="text-center group">
            <div className="h-20 w-full rounded-lg overflow-hidden border border-gray-100 bg-gray-50 relative">
              <img
                src={imageSrc}
                alt={item.name}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/100/f0f0f0?text=CLO";
                }}
              />
            </div>
            <p className="text-[9px] mt-1 font-bold text-gray-400 truncate uppercase">
              {item.type || item.category}
            </p>
          </div>
        );
      })}
    </div>

    {/* ✅ Confirm Wear Button */}
    <button
      onClick={() => confirmWear(outfit._id)}
      className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2.5 rounded-lg transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2"
    >
      ✅ I WORE THIS TODAY
    </button>
  </div>
);

const Outfits = () => {
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch outfits from backend
  useEffect(() => {
    fetchOutfits();
  }, []);

  const fetchOutfits = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/outfits`);
      const data = await res.json();
      setSavedOutfits(data);
    } catch (err) {
      console.error("Failed to fetch outfits", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update wear date and save to database
  const updateWearDate = async (outfitId, date) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/outfits/${outfitId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wearDate: date }),
      });

      if (response.ok) {
        setSavedOutfits((prev) =>
          prev.map((o) => (o._id === outfitId ? { ...o, wearDate: date } : o))
        );
      } else {
        console.error("Failed to save wear date to database");
      }
    } catch (err) {
      console.error("Error connecting to backend", err);
    }
  };

  // ✅ Delete outfit
  const deleteOutfit = async (outfitId) => {
    if (!window.confirm("Delete this outfit?")) return;
    try {
      await fetch(`${BACKEND_URL}/api/outfits/${outfitId}`, {
        method: "DELETE",
      });
      setSavedOutfits((prev) => prev.filter((o) => o._id !== outfitId));
    } catch (err) {
      console.error("Failed to delete outfit", err);
    }
  };

  // ✅ Log items as worn in the Wardrobe (Updates Stats & Repeat Rule)
  const confirmWear = async (outfitId) => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/outfits/${outfitId}/confirm-wear`, {
        method: "POST"
      });
      if (res.ok) {
        alert("Success! Your wardrobe stats have been updated.");
        // Remove from planner list as it has now been worn
        setSavedOutfits((prev) => prev.filter((o) => o._id !== outfitId));
      } else {
        alert("Failed to update wardrobe. Make sure the items exist in your closet.");
      }
    } catch (err) {
      console.error("Error updating wear count", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Outfit Planner</h1>
            <p className="text-sm text-gray-500">Plan your week and track your wardrobe repeats.</p>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center mt-20">
            <div className="w-10 h-10 border-4 border-rose-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 mt-4 font-medium">Syncing your schedule...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedOutfits.length > 0 ? (
              savedOutfits.map((outfit) => (
                <OutfitCard
                  key={outfit._id}
                  outfit={outfit}
                  updateWearDate={updateWearDate}
                  deleteOutfit={deleteOutfit}
                  confirmWear={confirmWear}
                />
              ))
            ) : (
              <div className="col-span-full bg-white p-12 rounded-2xl border-2 border-dashed border-gray-200 text-center">
                <p className="text-gray-400 font-medium">No outfits planned yet.</p>
                <p className="text-xs text-gray-400 mt-1">Save an outfit from the Chat to see it here!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Outfits;