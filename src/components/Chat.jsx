import React, { useState, useEffect, useRef } from "react";
import { FiMessageCircle, FiShoppingBag } from "react-icons/fi";
import { sendChatMessage } from "../services/chatService";

const initialMessages = [
  {
    sender: "bot",
    text: "👋 Hi! I'm StyleMate AI. I'll check your wardrobe and the weather to suggest the perfect outfit.",
    items: []
  }
];

const quickSuggestions = [
  "Winter party outfit",
  "Casual winter look",
  "Office wear for winter",
  "Traditional wedding outfit",
  "College outfit",
  "What should I wear today?"
];

const Chat = () => {
  // ✅ Load messages from localStorage if available
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chatMessages");
    return saved ? JSON.parse(saved) : initialMessages;
  });

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // ✅ Scroll to bottom on new message
  useEffect(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  // ✅ Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  const handleSend = async (overrideInput) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim() || loading) return;

    setMessages(prev => [...prev, { sender: "user", text: textToSend }]);
    setInput(""); 
    setLoading(true);

    try {
      const data = await sendChatMessage(textToSend);
      setMessages(prev => [
        ...prev,
        { 
            sender: "bot", 
            text: data.response, 
            items: data.items || [], 
            missingItems: data.missingItems || [] 
        }
      ]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: "bot", text: "❌ Connection error. Please ensure the backend is running." }]);
    } finally { 
        setLoading(false); 
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-4 md:p-10 font-sans">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-rose-600 to-rose-500 text-white">
          <div className="flex items-center gap-3">
            <FiMessageCircle size={24} />
            <div>
              <h2 className="text-xl font-bold leading-tight">StyleMate AI</h2>
              <p className="text-xs text-rose-100 font-medium">Your Personal Stylist</p>
            </div>
          </div>
        </div>

        {/* Quick Suggestions */}
        <div className="p-4 border-b bg-gray-50 flex flex-wrap gap-2">
          {quickSuggestions.map((q, i) => (
            <button 
              key={i} 
              onClick={() => handleSend(q)} 
              className="px-4 py-1.5 text-xs font-semibold rounded-full bg-white border border-rose-200 text-rose-600 hover:bg-rose-500 hover:text-white transition-all shadow-sm"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages Window */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6 bg-[#f8f9fa]">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] md:max-w-2xl p-4 rounded-2xl shadow-sm ${
                msg.sender === "user" 
                ? "bg-rose-600 text-white rounded-tr-none" 
                : "bg-white text-gray-800 border border-gray-200 rounded-tl-none"
              }`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>

                {/* Wardrobe Item Cards */}
             {msg.items?.length > 0 && (
  <div className="mt-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {msg.items.map(item => (
        <div key={item._id} className="bg-white rounded-xl p-2 border border-gray-100 shadow-sm relative overflow-hidden group">
          <img 
            src={`http://localhost:5006${item.imageUrl}`} 
            alt={item.name} 
            className="w-full h-44 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
          />
          <div className="p-2">
            <p className="text-sm font-bold truncate">{item.name}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.category} • {item.color}</p>
          </div>
          {item.aiCategory === "WarmLayer" && (
            <span className="absolute top-3 left-3 px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold rounded-md shadow-md">
              ❄️ Winter Layer
            </span>
          )}
        </div>
      ))}
    </div>

    {/* ✅ Save Outfit Button with automatic category detection */}
   {/* ✅ Save Outfit Button with auto category + unique name */}
<div className="mt-3 text-right">
  <button
    onClick={() => {
      if (window.saveOutfitFromChat) {
        // --- Auto-detect category based on message text ---
        let detectedCategory = "Casual";
        const text = msg.text.toLowerCase();
        if (text.includes("office") || text.includes("interview") || text.includes("work")) detectedCategory = "Work";
        else if (text.includes("party") || text.includes("evening") || text.includes("date")) detectedCategory = "Evening";
        else if (text.includes("traditional") || text.includes("wedding") || text.includes("festival")) detectedCategory = "Traditional";

        // --- Generate unique outfit name ---
        const now = new Date();
        const dateStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
        const timeStr = now.toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' });
        const uniqueName = `AI Outfit (${dateStr} ${timeStr})`;

        window.saveOutfitFromChat(uniqueName, detectedCategory, msg.items);
        alert(`💾 Outfit saved as "${uniqueName}" (${detectedCategory})!`);
      } else {
        alert("❌ Outfit saving function not available.");
      }
    }}
    className="px-4 py-2 bg-rose-500 text-white rounded-xl text-sm font-semibold hover:bg-rose-600 transition"
  >
    💾 Save Outfit
  </button>
</div>

  </div>
)}


                {/* Gap Analysis / Shopping Recommendations */}
                {msg.missingItems?.length > 0 && (
                  <div className="mt-5 p-4 bg-amber-50 border border-amber-100 rounded-2xl shadow-inner">
                    <div className="flex items-center gap-2 mb-3 text-amber-800">
                      <FiShoppingBag size={18} />
                      <span className="text-xs font-black uppercase tracking-widest">Store Suggestions</span>
                    </div>
                    <div className="space-y-2">
                      {msg.missingItems.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-amber-200 shadow-sm">
                          <span className="text-[11px] font-semibold text-gray-700">{item}</span>
                          <button className="text-[9px] bg-rose-500 text-white px-3 py-1 rounded-full font-bold hover:bg-rose-600 transition-colors">
                            BUY NOW
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-rose-500 font-medium animate-pulse">
              <span className="text-sm italic">🤖 Finding your best look...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t bg-white flex gap-3 items-center">
          <input 
            value={input} 
            onChange={e => setInput(e.target.value)} 
            onKeyDown={e => e.key === "Enter" && handleSend()} 
            placeholder="What should I wear for an interview?" 
            className="flex-grow bg-gray-50 border border-gray-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-rose-400 outline-none transition-all"
          />
          <button 
            onClick={() => handleSend()} 
            disabled={loading} 
            className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-4 rounded-2xl font-bold transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
