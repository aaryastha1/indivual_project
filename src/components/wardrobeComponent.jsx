// components/Wardrobe.jsx

import React, { useState, useEffect } from 'react';
import { getWardrobeItems } from '../services/wardrobeService';

// Dummy data structure matching the backend model and image display
const dummyItems = [
    { id: 1, name: "Black Midi Dress", category: "Dresses", imageUrl: "/dress.jpg", timesWorn: 23, lastWornDays: 2, isSustainable: true },
    { id: 2, name: "Denim Jacket", category: "Outerwear", imageUrl: "/denim.jpg", timesWorn: 45, lastWornDays: 7, isSustainable: true },
    { id: 3, name: "White T-Shirt", category: "Tops", imageUrl: "/tshirt.jpg", timesWorn: 67, lastWornDays: 1, isSustainable: false },
    { id: 4, name: "Beige Blazer", category: "Outerwear", imageUrl: "/blazer.jpg", timesWorn: 18, lastWornDays: 3, isSustainable: false },
];

const categories = ["All", "Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories"];

const Wardrobe = () => {
    const [items, setItems] = useState(dummyItems);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // useEffect(() => {
    //     const fetchItems = async () => {
    //         try {
    //             const data = await getWardrobeItems();
    //             setItems(data);
    //         } catch (error) {
    //             console.error("Failed to fetch wardrobe:", error);
    //             // Fallback to dummy data in case of failure
    //             setItems(dummyItems);
    //         }
    //     };
    //     fetchItems();
    // }, []);

    const filteredItems = items.filter(item => {
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const totalItems = items.length;
    const sustainableItems = items.filter(item => item.isSustainable).length;
    const mostWornItem = items.reduce((max, item) => item.timesWorn > max.timesWorn ? item : max, { timesWorn: -1 });
    const avgWear = (items.reduce((sum, item) => sum + item.timesWorn, 0) / totalItems).toFixed(0);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <header className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">My Wardrobe</h1>
                <button 
                    className="flex items-center px-4 py-2 bg-pink-500 text-white rounded-full shadow-lg hover:bg-pink-600 transition duration-300"
                    // Add functionality to open the 'Add Item' modal here
                >
                    <span className="text-xl mr-2">+</span> Add Item
                </button>
            </header>

            {/* Search and Filter Row */}
            <div className="bg-white p-4 rounded-xl shadow-md mb-6">
                <div className="flex space-x-3 mb-4">
                    <input
                        type="text"
                        placeholder="Search your wardrobe..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-grow p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent"
                    />
                    <button className="p-3 border border-gray-200 rounded-lg hover:bg-gray-100">
                        Filters
                    </button>
                    <button className="p-3 border border-gray-200 rounded-lg hover:bg-gray-100">
                        {/* Grid/List Toggle Icon */}
                        &#9776; 
                    </button>
                </div>
                
                {/* Category Filters */}
                <div className="flex space-x-2 overflow-x-auto pb-1">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat === selectedCategory ? 'All' : cat)}
                            className={`px-4 py-1 rounded-full text-sm transition duration-150 ${
                                cat === selectedCategory
                                    ? 'bg-pink-500 text-white shadow-md'
                                    : 'bg-gray-200 text-gray-700 hover:bg-pink-100'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>
            
            {/* Stats Bar */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                <StatCard title="Total Items" value={totalItems} />
                <StatCard title="Most Worn" value={mostWornItem.name || 'N/A'} />
                <StatCard title="Sustainable" value={`${(sustainableItems / totalItems * 100).toFixed(0)}%`} color="text-green-600" />
                <StatCard title="Avg. Wear" value={`${avgWear} times`} />
            </div>

            {/* Items Grid  */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredItems.map(item => (
                    <ItemCard key={item.id} item={item} />
                ))}
            </div>

        </div>
    );
};

// Helper Components
const StatCard = ({ title, value, color = 'text-gray-800' }) => (
    <div className="bg-white p-4 rounded-xl shadow-md text-center">
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
);

const ItemCard = ({ item }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-shadow hover:shadow-xl">
        <div className="relative">
            <img src={item.imageUrl} alt={item.name} className="w-full h-64 object-cover" />
            <div className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md cursor-pointer">
                <span className="text-gray-500 hover:text-red-500">&hearts;</span>
            </div>
            {item.isSustainable && (
                <div className="absolute top-2 left-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                    Eco
                </div>
            )}
        </div>
        <div className="p-4">
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{item.category}</p>
            <div className="flex justify-between text-xs text-gray-600">
                <span><span className="text-pink-500">↓</span> {item.timesWorn}x</span>
                <span>{item.lastWornDays} days ago</span>
            </div>
        </div>
    </div>
);

export default Wardrobe;