// import axios from "axios";

// const API_URL = "http://localhost:5006/api/chatbot";

// export const sendChatMessage = async (message) => {
//   const colors = ["black","white","blue","red","green","yellow","pink","beige","grey","multi"];
//   const lower = message.toLowerCase();
//   const detectedColor = colors.find(c => lower.includes(c)) || null;

//   let weatherTemp = 20;
//   if (lower.includes("very cold") || lower.includes("freezing")) weatherTemp = 5;
//   else if (lower.includes("cold") || lower.includes("little cold")) weatherTemp = 10;
//   else if (lower.includes("mild") || lower.includes("normal")) weatherTemp = 20;
//   else if (lower.includes("warm") || lower.includes("hot")) weatherTemp = 30;
//   else if (lower.includes("very hot") || lower.includes("summer")) weatherTemp = 35;

//   const res = await axios.post(API_URL, { message, weatherTemp, color: detectedColor });
//   return res.data;
// };

import axios from "axios";

const API_URL = "http://127.0.0.1:8000/chat";

export const sendChatMessage = async (message, userId) => {
  if (!message || !userId) throw new Error("Message and userId required");

  const lower = message.toLowerCase();

  let weatherTemp = 20;
  if (lower.includes("winter") || lower.includes("cold")) weatherTemp = 10;
  if (lower.includes("very cold")) weatherTemp = 5;
  if (lower.includes("summer") || lower.includes("hot")) weatherTemp = 35;

  const res = await axios.post(API_URL, {
    userId,
    message,
    weatherTemp
  });

  return res.data;
};
