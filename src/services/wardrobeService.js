// services/wardrobeService.js
import axios from 'axios';

const API_URL = 'http://localhost:5006/api/items';

export const getWardrobeItems = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Toggle favorite status of an item
export const toggleFavorite = async (itemId) => {
  const response = await axios.patch(`${API_URL}/${itemId}/favorite`);
  return response.data;
};


export const addNewItem = async (itemData) => {
  // itemData is FormData containing the image file
  const response = await axios.post(API_URL, itemData, {
    headers: {
      'Content-Type': 'multipart/form-data', // important for file uploads
    },
  });
  return response.data;
};
