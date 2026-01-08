import axios from "axios";

const API_URL = "http://localhost:5006/api/chatbot";

export const sendChatMessage = async (message) => {
  const colors = ["black","white","blue","red","green","yellow","pink","beige","grey","multi"];
  const lower = message.toLowerCase();
  const detectedColor = colors.find(c=>lower.includes(c)) || null;

  let weatherTemp = 20;
  if (lower.includes("very cold") || lower.includes("freezing")) weatherTemp = 5;
  else if (lower.includes("cold") || lower.includes("little cold")) weatherTemp = 10;
  else if (lower.includes("mild") || lower.includes("normal")) weatherTemp = 20;
  else if (lower.includes("warm") || lower.includes("hot")) weatherTemp = 30;
  else if (lower.includes("very hot") || lower.includes("summer")) weatherTemp = 35;

  const res = await axios.post(API_URL,{ message, weatherTemp, color: detectedColor });
  return res.data;
};


