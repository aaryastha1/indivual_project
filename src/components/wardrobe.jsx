// import React, { useState, useEffect } from "react";
// import AddItemModal from "../components/addItemModel";
// import axios from "axios";

// const BACKEND_URL = "http://localhost:5006";
// const API_URL = `${BACKEND_URL}/api/items`;

// const categories = ["All", "Pant", "T-Shirt", "Dress", "Outerwear", "Cardigan", "Warm Layers", "Jacket", "Skirt", "Coat", "Joggers", "Traditional"];

// const Wardrobe = () => {
//   const [items, setItems] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   // Fetch wardrobe items from backend
//   useEffect(() => {
//     const fetchItems = async () => {
//       try {
//         const res = await axios.get(API_URL);
//         const data = res.data.map(item => ({
//           ...item,
//           imageUrl: item.imageUrl.startsWith("http") ? item.imageUrl : BACKEND_URL + item.imageUrl
//         }));
//         setItems(data);
//       } catch (err) {
//         console.error("Failed to fetch wardrobe items:", err.message);
//       }
//     };
//     fetchItems();
//   }, []);

//   // Add a new item
//   const handleAddItem = (newItem) => {
//     if (!newItem.imageUrl.startsWith("http")) {
//       newItem.imageUrl = BACKEND_URL + newItem.imageUrl;
//     }
//     setItems(prev => [newItem, ...prev]);
//   };

//   // Toggle favorite
//   const handleToggleFavorite = async (id) => {
//     try {
//       const res = await axios.patch(`${API_URL}/${id}/favorite`);
//       let updatedItem = res.data;
//       if (!updatedItem.imageUrl.startsWith("http")) {
//         updatedItem.imageUrl = BACKEND_URL + updatedItem.imageUrl;
//       }
//       setItems(prev => prev.map(i => i._id === id ? updatedItem : i));
//     } catch (err) {
//       console.error("Failed to toggle favorite:", err.message);
//     }
//   };

//   // Filtered items
//   const filteredItems = items.filter(item => {
//     const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
//     const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   // Stats
//   const totalItems = items.length;
//   const sustainableItems = items.filter(i => i.isSustainable).length;
//   const mostWornItem = items.reduce((max, i) => (i.timesWorn > max.timesWorn ? i : max), { timesWorn: -1, name: "N/A" });
//   const avgWear = totalItems > 0 ? (items.reduce((sum, i) => sum + i.timesWorn, 0) / totalItems).toFixed(0) : 0;
//   const totalFavorites = items.filter(i => i.isFavorite).length;

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Search + Add */}
//       <div className="bg-white p-4 rounded-xl shadow-md mb-6">
//         <div className="flex items-center space-x-3 mb-4">
//           <input
//             type="text"
//             placeholder="Search your wardrobe..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="flex-grow p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent"
//           />
//           <button
//             onClick={() => setIsModalOpen(true)}
//             className="px-4 py-2 bg-rose-600 text-white rounded-lg shadow hover:bg-rose-700"
//           >
//             + Add Item
//           </button>
//         </div>
//         {/* Category Filter */}
//         <div className="flex space-x-2 overflow-x-auto pb-1">
//           {categories.map(cat => (
//             <button
//               key={cat}
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${
//                 cat === selectedCategory ? "bg-pink-500 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-pink-100"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-5 gap-4 mb-8">
//         <StatCard title="Total Items" value={totalItems} />
//         <StatCard title="Most Worn" value={mostWornItem.name} />
//         <StatCard title="Sustainable" value={`${((sustainableItems / totalItems) * 100).toFixed(0)}%`} color="text-green-600" />
     
//         <StatCard title="Favorites" value={totalFavorites} color="text-red-500" />
//       </div>

//       {/* Items Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {filteredItems.map(item => (
//           <ItemCard key={item._id} item={item} toggleFavorite={handleToggleFavorite} />
//         ))}
//       </div>

//       {/* Add Item Modal */}
//       <AddItemModal
//         isVisible={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onAddItem={handleAddItem}
//         categories={categories.slice(1)}
//       />
//     </div>
//   );
// };

// // Stat Card
// const StatCard = ({ title, value, color = "text-gray-800" }) => (
//   <div className="bg-white p-4 rounded-xl shadow-md text-center">
//     <p className="text-sm text-gray-500 mb-1">{title}</p>
//     <p className={`text-xl font-bold ${color}`}>{value}</p>
//   </div>
// );

// // Item Card
// const ItemCard = ({ item, toggleFavorite }) => (
//   <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-shadow hover:shadow-xl">
//     <div className="relative">
//       <img src={item.imageUrl} alt={item.name} className="w-full h-64 object-cover" />
//       {item.isSustainable && (
//         <div className="absolute top-2 left-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
//           Eco
//         </div>
//       )}
//       <div
//         className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-md cursor-pointer group hover:bg-red-50 transition transform hover:scale-110"
//         title="Add to Favorites"
//         onClick={() => toggleFavorite(item._id)}
//       >
//         <svg
//           className={`w-5 h-5 transition ${item.isFavorite ? "text-red-500" : "text-gray-400 group-hover:text-red-500"}`}
//           fill="none"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth="2"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
//         </svg>
//       </div>
//     </div>
//     <div className="p-4">
//       <h3 className="text-lg font-semibold">{item.name}</h3>
//       <p className="text-sm text-gray-500 mb-2">{item.category}</p>
//       <div className="flex items-center gap-2 mb-2">
//         <span className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: item.color }}></span>
//         <span className="text-xs text-gray-600">{item.color}</span>
//       </div>
//     </div>
//   </div>
// );

// export default Wardrobe;


import React, { useState, useEffect } from "react";
import AddItemModal from "../components/addItemModel";
import axios from "axios";

const BACKEND_URL = "http://localhost:5006";
const API_URL = `${BACKEND_URL}/api/items`;

const categories = ["All", "Pant", "T-Shirt", "Dress", "Outerwear", "Cardigan", "Warm Layers", "Jacket", "Skirt", "Coat", "Joggers", "Traditional"];

const Wardrobe = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch wardrobe items from backend
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get(API_URL);
        const data = res.data.map(item => ({
          ...item,
          imageUrl: item.imageUrl.startsWith("http") ? item.imageUrl : BACKEND_URL + item.imageUrl
        }));
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch wardrobe items:", err.message);
      }
    };
    fetchItems();
  }, []);

  // Add a new item
  const handleAddItem = (newItem) => {
    if (!newItem.imageUrl.startsWith("http")) {
      newItem.imageUrl = BACKEND_URL + newItem.imageUrl;
    }
    setItems(prev => [newItem, ...prev]);
  };

  // Delete item
  const handleDeleteItem = async (id) => {
  if (!window.confirm("Are you sure you want to delete this item?")) return;
  try {
    // Ensure the ID is being passed correctly to the URL
    await axios.delete(`${API_URL}/${id}`); 
    setItems(prev => prev.filter(i => i._id !== id));
  } catch (err) {
    console.error("Delete Error:", err.response || err.message);
    alert("Failed to delete item. Check if the ID exists in the database.");
  }
};

  // Filtered items
  const filteredItems = items.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- Stats Logic ---
  const totalItems = items.length;
  
  // Finds the item with the highest wear count for the dashboard
  const mostWornItem = items.length > 0 
    ? items.reduce((max, i) => ((i.timesWorn || 0) > (max.timesWorn || 0) ? i : max), items[0])
    : { name: "N/A", timesWorn: 0 };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Search + Add */}
      <div className="bg-white p-4 rounded-xl shadow-md mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <input
            type="text"
            placeholder="Search your wardrobe..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-grow p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none"
          />
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-rose-600 text-white rounded-lg shadow hover:bg-rose-700 transition"
          >
            + Add Item
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1 rounded-full text-sm whitespace-nowrap transition ${
                cat === selectedCategory ? "bg-rose-500 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-rose-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Clothes" value={totalItems} />
        <StatCard 
          title="Most Worn" 
          value={mostWornItem.timesWorn > 0 ? `${mostWornItem.name} (${mostWornItem.timesWorn})` : "None"} 
        />
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <ItemCard key={item._id} item={item} deleteItem={handleDeleteItem} />
        ))}
      </div>

      {/* Add Item Modal */}
      <AddItemModal
        isVisible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddItem={handleAddItem}
        categories={categories.slice(1)}
      />
    </div>
  );
};

// Stat Card Component
const StatCard = ({ title, value }) => (
  <div className="bg-white p-4 rounded-xl shadow-md text-center border border-gray-50">
    <p className="text-xs text-gray-500 mb-1 uppercase font-bold tracking-tight">{title}</p>
    <p className="text-xl font-black text-gray-800">{value}</p>
  </div>
);

// Item Card Component
const ItemCard = ({ item, deleteItem }) => {
  // Rule Check: Only alert for Tops (not Pants) if worn 2+ times [cite: 2026-01-08]
  const isTop = !["Pant", "Joggers", "Skirt"].includes(item.category);
  const reachLimit = isTop && (item.timesWorn >= 7);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all hover:-translate-y-1 relative group">
      <div className="relative h-64 overflow-hidden">
        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
        
        {/* Wear Count Badge */}
        <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 text-white text-[10px] font-bold rounded backdrop-blur-sm">
          WORN: {item.timesWorn || 0}
        </div>

        {/* Limit Alert Badge */}
        {reachLimit && (
          <div className="absolute top-2 left-2 px-2 py-1 bg-rose-600 text-white text-[9px] font-black rounded shadow-lg animate-pulse">
            MAX REPEATS REACHED
          </div>
        )}

        {/* Delete Button */}
        <button
          onClick={() => deleteItem(item._id)}
          className="absolute top-2 right-2 p-2 bg-white/90 rounded-full text-rose-500 shadow hover:bg-rose-600 hover:text-white transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path d="M3 6h18M9 6v12m6-12v12M5 6l1 14h12l1-14" />
          </svg>
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-gray-800 text-lg">{item.name}</h3>
        <p className="text-sm text-gray-500 mb-2 font-medium">{item.category}</p>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border border-gray-100 shadow-inner" style={{ backgroundColor: item.color }}></div>
          <span className="text-xs text-gray-400 font-bold uppercase">{item.color}</span>
        </div>
      </div>
    </div>
  );
};

export default Wardrobe;