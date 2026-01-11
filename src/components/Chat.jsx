// import React, { useState, useEffect, useRef } from "react";
// import { FiMessageCircle, FiSave, FiTrash2 } from "react-icons/fi";
// import { sendChatMessage } from "../services/chatService";

// const initialMessages = [
//   {
//     sender: "bot",
//     text: "👋 Hi! I'm StyleMate AI. I'll check your wardrobe and the weather to suggest the perfect outfit.",
//     items: []
//   }
// ];

// const quickSuggestions = [
//   "Winter party outfit",
//   "Casual winter look",
//   "Office wear for winter",
//   "Traditional wedding outfit",
//   "College outfit",
//   "What should I wear today?"
// ];

// const Chat = () => {
//   const [messages, setMessages] = useState(() => {
//     const saved = localStorage.getItem("chatMessages");
//     return saved ? JSON.parse(saved) : initialMessages;
//   });

//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [isSuggesting, setIsSuggesting] = useState(false);
//   const messagesEndRef = useRef(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading, isSuggesting]);

//   useEffect(() => {
//     localStorage.setItem("chatMessages", JSON.stringify(messages));
//   }, [messages]);

//   // SAVE OUTFIT
//   const handleSaveOutfit = async (msg) => {
//     try {
//       const res = await fetch("http://localhost:5006/api/outfits", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name: `AI Style: ${new Date().toLocaleDateString()}`,
//           category: "AI Suggested",
//           wearDate: new Date().toISOString(),
//           items: msg.items.map(item => ({
//             type: item.category,
//             name: item.name,
//             imageUrl: item.imageUrl,
//             originalItemId: item._id
//           }))
//         })
//       });

//       if (res.ok) {
//         alert("👗 Outfit saved to Planner!");
//       } else {
//         alert("❌ Failed to save outfit");
//       }
//     } catch (err) {
//       alert("❌ Backend error");
//     }
//   };

//   const handleSend = async (overrideInput) => {
//     const textToSend = overrideInput || input;
//     if (!textToSend.trim() || loading || isSuggesting) return;

//     setMessages(prev => [...prev, { sender: "user", text: textToSend }]);
//     setInput("");
//     setLoading(true);

//     try {
//       const data = await sendChatMessage(textToSend);
//       setLoading(false);
//       setIsSuggesting(true);

//       setTimeout(() => {
//         setIsSuggesting(false);
//         setMessages(prev => [
//           ...prev,
//           {
//             sender: "bot",
//             text: data.response,
//             items: data.items || []
//           }
//         ]);
//       }, 3000);

//     } catch {
//       setLoading(false);
//       setIsSuggesting(false);
//       setMessages(prev => [...prev, { sender: "bot", text: "❌ Connection error" }]);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center p-3">
//       <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl flex flex-col h-[90vh]">

//         {/* HEADER */}
//         <div className="p-3 bg-rose-600 text-white flex justify-between items-center">
//           <div className="flex items-center gap-2">
//             <FiMessageCircle />
//             <h2 className="font-bold">StyleMate AI</h2>
//           </div>
//           <button
//             onClick={() => {
//               if (window.confirm("Clear chat?")) {
//                 setMessages(initialMessages);
//                 localStorage.removeItem("chatMessages");
//               }
//             }}
//           >
//             <FiTrash2 />
//           </button>
//         </div>

//         {/* QUICK SUGGESTIONS */}
//         <div className="p-2 bg-gray-50 flex flex-wrap gap-2">
//           {quickSuggestions.map((q, i) => (
//             <button
//               key={i}
//               onClick={() => handleSend(q)}
//               className="px-3 py-1 text-xs bg-white border rounded-full hover:bg-rose-600 hover:text-white"
//             >
//               {q}
//             </button>
//           ))}
//         </div>

//         {/* CHAT BODY */}
//         <div className="flex-1 p-4 overflow-y-auto space-y-4">
//           {messages.map((msg, i) => (
//             <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
//               <div className={`max-w-xl p-3 rounded-xl text-sm ${
//                 msg.sender === "user"
//                   ? "bg-rose-600 text-white"
//                   : "bg-gray-100"
//               }`}>
//                 {msg.text}

//                 {msg.items?.length > 0 && (
//                   <>
//                     <div className="grid grid-cols-2 gap-2 mt-3">
//                       {msg.items.map(item => (
//                         <div key={item._id} className="bg-white rounded-lg border">
//                           <img
//                             src={`http://localhost:5006${item.imageUrl}`}
//                             alt={item.name}
//                             className="h-28 w-full object-cover rounded-t-lg"
//                           />
//                           <div className="p-1">
//                             <p className="text-xs font-bold">{item.name}</p>
//                             <p className="text-[10px] text-rose-500">{item.category}</p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="flex justify-end mt-2">
//                       <button
//                         onClick={() => handleSaveOutfit(msg)}
//                         className="flex items-center gap-1 px-3 py-1 bg-rose-500 text-white text-xs rounded-lg"
//                       >
//                         <FiSave /> Save
//                       </button>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           ))}

//           {/* AI THINKING */}
//           {loading && (
//             <div className="flex items-center gap-2 text-rose-500 text-xs font-bold">
//               <div className="ai-typing">
//                 <span></span>
//                 <span></span>
//                 <span></span>
//               </div>
//               Scanning closet...
//             </div>
//           )}

//           {isSuggesting && (
//             <div className="text-xs text-rose-600 animate-pulse">
//               ✨ StyleMate is curating your look...
//             </div>
//           )}

//           <div ref={messagesEndRef} />
//         </div>

//         {/* INPUT */}
//         <div className="p-3 border-t flex gap-2">
//           <input
//             value={input}
//             onChange={e => setInput(e.target.value)}
//             onKeyDown={e => e.key === "Enter" && handleSend()}
//             placeholder="Ask for an outfit..."
//             className="flex-1 border rounded-xl px-4 py-2"
//           />
//           <button
//             onClick={() => handleSend()}
//             disabled={loading || isSuggesting}
//             className="bg-rose-600 text-white px-4 rounded-xl"
//           >
//             Send
//           </button>
//         </div>
//       </div>

//       {/* AI TYPING CSS */}
//       <style>{`
//         .ai-typing span {
//           width: 6px;
//           height: 6px;
//           background: #fb7185;
//           border-radius: 50%;
//           display: inline-block;
//           animation: bounce 1.4s infinite ease-in-out;
//         }
//         .ai-typing span:nth-child(2) { animation-delay: .2s }
//         .ai-typing span:nth-child(3) { animation-delay: .4s }

//         @keyframes bounce {
//           0%,80%,100% { transform: scale(0); }
//           40% { transform: scale(1); }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Chat;


import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiMessageCircle, FiSave, FiTrash2 } from "react-icons/fi";
import { sendChatMessage } from "../services/chatService";
import axios from "axios";

const initialMessages = [{
  sender: "bot",
  text: "👋 Hi! I'm StyleMate AI. I'll check your wardrobe first, and if something is missing, I'll suggest from our catalog.",
  items: []
}];

const quickSuggestions = ["Casual look", "Party outfit", "Traditional look", "College outfit", "Something new for birthday"];

const Chat = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chatMessages");
    return saved ? JSON.parse(saved) : initialMessages;
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const userId = "695b4815a7a6ed31890ac9a5";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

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
      const data = await sendChatMessage(textToSend, userId);
      setLoading(false);
      
      // Check if there are any owned items in the response to enable saving
      const hasOwnedItems = data.items?.some(item => item.source === "wardrobe");

      setMessages(prev => [...prev, {
        sender: "bot",
        text: data.response,
        items: data.items || [],
        canSave: hasOwnedItems // Only true if at least one item is from wardrobe
      }]);
    } catch (err) {
      setLoading(false);
      setMessages(prev => [...prev, { sender: "bot", text: "❌ Backend Error." }]);
    }
  };

  const handleSaveOutfit = async (items) => {
    // FILTER: Only keep items where source is "wardrobe"
    const ownedItemsOnly = items.filter(i => i.source === "wardrobe");

    if (ownedItemsOnly.length === 0) {
      alert("No owned items to save! Suggested catalog items cannot be added to your planner.");
      return;
    }

    const outfitName = prompt("Enter a name for this outfit:");
    if (!outfitName) return;

    const scheduleDate = prompt("Schedule for which date? (YYYY-MM-DD):", new Date().toISOString().split('T')[0]);
    
    try {
      const formattedItems = ownedItemsOnly.map(i => ({
        type: i.category || "Top",
        name: i.name,
        imageUrl: i.imageUrl,
        originalItemId: i._id || i.id 
      }));

      await axios.post("http://localhost:5006/api/outfits", {
        user: userId,
        name: outfitName,
        category: "My Wardrobe",
        items: formattedItems,
        wearDate: scheduleDate 
      });

      navigate("/outfits"); 
      
    } catch (err) {
      console.error("Save Error:", err);
      alert("Failed to save outfit.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-3 font-sans">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl flex flex-col h-[85vh]">
        
        <div className="p-4 bg-rose-600 text-white flex justify-between items-center rounded-t-2xl">
          <div className="flex items-center gap-2">
            <FiMessageCircle size={20} />
            <h2 className="font-bold uppercase tracking-wider text-sm">StyleMate AI</h2>
          </div>
          <button onClick={() => setMessages(initialMessages)} className="hover:opacity-75 transition"><FiTrash2 /></button>
        </div>

        <div className="p-2 bg-gray-50 flex gap-2 border-b overflow-x-auto no-scrollbar">
          {quickSuggestions.map((q, i) => (
            <button key={i} onClick={() => handleSend(q)} className="px-4 py-1.5 text-xs bg-white border border-rose-200 rounded-full whitespace-nowrap hover:bg-rose-500 hover:text-white transition shadow-sm">
              {q}
            </button>
          ))}
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.sender === "user" ? "bg-rose-600 text-white shadow-md" : "bg-gray-100 text-gray-800 border"}`}>
                {msg.text}

                {msg.items?.length > 0 && (
                  <>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      {msg.items.map((item, idx) => (
                        <div key={idx} className="relative bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="h-32 w-full object-cover"
                            onError={(e) => { e.target.src = "https://via.placeholder.com/150?text=No+Photo"; }}
                          />
                          <div className="p-2">
                            <p className="text-[10px] font-bold text-gray-700 truncate">{item.name}</p>
                            <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase ${item.source === 'wardrobe' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                              {item.source === 'wardrobe' ? 'Owned' : 'Suggested'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Only show button if 'canSave' is true (at least one owned item exists) */}
                    {msg.sender === "bot" && msg.canSave && (
                      <div className="mt-3">
                        <button 
                          onClick={() => handleSaveOutfit(msg.items)}
                          className="w-full flex justify-center items-center gap-2 bg-rose-600 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-rose-700 transition shadow-lg"
                        >
                          <FiSave size={14} /> Save Owned Items to Outfits
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
          {loading && <div className="text-xs text-rose-500 font-bold animate-bounce flex items-center gap-1 ml-2"><span>👗</span> Checking...</div>}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t bg-white flex gap-2 rounded-b-2xl">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="flex-1 border-2 border-gray-100 rounded-xl px-4 py-2 outline-none focus:border-rose-400 transition"
          />
          <button onClick={() => handleSend()} className="bg-rose-600 text-white px-6 rounded-xl font-bold hover:bg-rose-700 active:scale-95 transition">Send</button>
        </div>
      </div>
    </div>
  );
};

export default Chat;