// src/pages/ChatAssistant.jsx (COMPLETE AND CORRECTED)

import React, { useState } from 'react';
import axios from 'axios';

// --- CONFIGURATION ---
const CHAT_API_URL = "http://localhost:5006/api/chat";
const BACKEND_URL = "http://localhost:5006"; 

// --- MOCK SAVED OUTFIT DATA (Matches your Outfit Planner UI) ---
const mockSavedOutfits = {
    'casual_weekend_id': {
        title: "Casual Weekend",
        category: "Casual",
        date: "Nov 30, 2025",
        items: [
            { type: 'Top', name: 'White T-Shirt', imageUrl: `${BACKEND_URL}/images/white_tee.jpg` }, // Placeholder path
            { type: 'Bottom', name: 'High-Waist Jeans', imageUrl: `${BACKEND_URL}/images/jeans.jpg` }, // Placeholder path
            { type: 'Shoes', name: 'Red Sneakers', imageUrl: `${BACKEND_URL}/images/red_sneakers.jpg` } // Placeholder path
        ]
    },
    'date_night_id': { 
        title: "Elegant Date Night",
        category: "Evening",
        date: "Dec 5, 2025",
        items: [
            { type: 'Dress', name: 'Black Midi', imageUrl: `${BACKEND_URL}/images/black_midi.jpg` },
            { type: 'Outer', name: 'White Blazer', imageUrl: `${BACKEND_URL}/images/white_blazer.jpg` }
        ]
    }
};

// --- OutfitCard Component Mockup (Renders the suggested outfit) ---
const OutfitCard = ({ data }) => (
    <div className="bg-white border rounded-xl shadow-lg p-4">
        <h3 className="font-bold text-lg mb-2">{data.title}</h3>
        <p className="text-sm text-purple-600 mb-3">{data.category} - {data.date}</p>
        <div className="flex space-x-4 overflow-x-auto">
            {data.items.map((item, i) => (
                <div key={i} className="text-center flex-shrink-0 w-24">
                    {/* Image from saved outfit */}
                    <div className="h-24 w-24 rounded-md mx-auto overflow-hidden">
                        {/* Ensure your backend serves images from the correct path, e.g., /images/ */}
                        <img 
                            src={item.imageUrl || "https://via.placeholder.com/100/f0f0f0?text=CLO"}
                            alt={item.name} 
                            className="w-full h-full object-cover"
                            // Simple error handler for missing images
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/100/f0f0f0?text=CLO"; }}
                        />
                    </div>
                    <p className="text-xs mt-1 font-medium">{item.type}</p>
                    <p className="text-xs text-gray-500 truncate">{item.name}</p>
                </div>
            ))}
        </div>
        <button className="mt-3 w-full py-1.5 bg-fuchsia-500 text-white text-sm rounded-lg hover:bg-fuchsia-600">
            View in Planner
        </button>
    </div>
);


export default function ChatAssistant() {
    const [messages, setMessages] = useState([
        { sender: 'assistant', text: "Hey there! I'm StyleMate. Ask me for personalized outfit advice!" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);


    const sendMessage = async (userMessage) => {
        if (!userMessage.trim() || isLoading) return;

        // 1. Display user message immediately
        const newUserMessage = { sender: 'user', text: userMessage };
        setMessages(prev => [...prev, newUserMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // 2. Send request to backend
            const response = await axios.post(CHAT_API_URL, { 
                message: userMessage, 
            });
            
            const { response: assistantText, outfitId } = response.data;

            let assistantMessage;

            if (outfitId) {
                // Case 1: Backend returned an Outfit ID (e.g., 'casual_weekend_id')
                const outfitData = mockSavedOutfits[outfitId];
                if (outfitData) {
                    // Create a special message object for rendering the card
                    assistantMessage = { 
                        sender: 'assistant', 
                        type: 'outfit_card', // The flag for conditional rendering
                        outfitData 
                    };
                } else {
                    // Fallback if the ID exists but local data is missing
                    assistantMessage = { sender: 'assistant', text: assistantText || "I found an outfit ID, but the details are unavailable!" };
                }
            } else {
                // Case 2: Standard text response
                assistantMessage = { sender: 'assistant', text: assistantText };
            }

            // 3. Display assistant response
            setMessages(prev => [...prev, assistantMessage]);

        } catch (error) {
            console.error("Chat API error:", error);
            const errorMessage = error.response?.data?.response || "Oops! I ran into an error getting that suggestion. (Could not connect to the style assistant.)";
            setMessages(prev => [...prev, { 
                sender: 'assistant', 
                text: errorMessage,
                isError: true 
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    // ... (Event Handlers)
    const handleQuickPrompt = (prompt) => sendMessage(prompt);
    const handleSendClick = () => sendMessage(input);
    const handleKeyPress = (e) => { if (e.key === 'Enter') sendMessage(input); };


    return (
        <div className="max-w-4xl mx-auto p-4 flex flex-col h-full bg-gray-50">
            {/* Header (Styling based on your UI images) */}
            <div className="bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white p-6 rounded-t-xl shadow-md">
                <h2 className="text-xl font-bold">Chat with StyleMate</h2>
                <p>Personalized outfit advice using your wardrobe.</p>
            </div>
            
            {/* Chat History Container */}
            <div className="flex-1 overflow-y-auto p-4 bg-white border-x border-b rounded-b-xl shadow-md space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        
                        {/* --- CRITICAL CONDITIONAL RENDERING BLOCK --- */}
                        {msg.type === 'outfit_card' ? (
                            // Render the OutfitCard component
                            <div className="max-w-md w-full p-2">
                                <p className="text-sm text-gray-500 mb-2">StyleMate Suggestion:</p>
                                <OutfitCard data={msg.outfitData} /> 
                            </div>
                        ) : (
                            // Render Standard Text Bubble
                            <div className={`max-w-xs md:max-w-md p-3 rounded-xl ${
                                msg.isError 
                                    ? 'bg-red-200 text-red-800' 
                                    : msg.sender === 'user' 
                                    ? 'bg-rose-500 text-white' 
                                    : 'bg-gray-100 text-gray-800' 
                            }`}>
                                {msg.text}
                            </div>
                        )}
                    </div>
                ))}
                {/* Loading Indicator */}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="max-w-xs md:max-w-md p-3 rounded-xl bg-gray-100 text-gray-800">
                            Thinking...
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-gray-50 border-t">
                {/* Quick Prompts (Matching your UI) */}
                <div className="flex space-x-2 mb-3">
                    <button onClick={() => handleQuickPrompt('Suggest me clothes for a cold birthday today')} className="text-xs px-3 py-1 border rounded-full text-purple-600 border-purple-300 hover:bg-purple-50 transition" disabled={isLoading}>
                        Suggest clothes for a cold birthday today
                    </button>
                    <button onClick={() => handleQuickPrompt('Plan an outfit for casual Saturday')} className="text-xs px-3 py-1 border rounded-full text-purple-600 border-purple-300 hover:bg-purple-50 transition" disabled={isLoading}>
                        Plan an outfit for casual Saturday
                    </button>
                </div>
                <div className="flex">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="flex-1 p-3 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                        placeholder="Ask me anything about your style..."
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleSendClick}
                        className={`p-3 rounded-r-lg text-white transition ${
                            isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-rose-500 hover:bg-rose-600'
                        }`}
                        disabled={isLoading}
                    >
                        {/* Send Icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-send">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}