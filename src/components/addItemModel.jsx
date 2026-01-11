// import React, { useState } from 'react';
// import { addNewItem } from '../services/wardrobeService';

// const categories = ["Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories"];
// const colors = ["Black", "White", "Blue", "Red", "Green", "Yellow", "Pink", "Beige", "Grey", "Multi"];

// const BACKEND_URL = "http://localhost:5006"; // Update if deployed

// const AddItemModal = ({ isVisible, onClose, onAddItem }) => {
//   const [form, setForm] = useState({
//     name: '',
//     category: categories[0],
//     color: colors[0],
//     isSustainable: false,
//   });
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [filePreview, setFilePreview] = useState(null);
//   const [loading, setLoading] = useState(false);

//   if (!isVisible) return null;

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setSelectedFile(file);
//       setFilePreview(URL.createObjectURL(file));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!selectedFile || !form.name.trim()) {
//       alert("Please select a picture and give the item a name.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append('name', form.name);
//       formData.append('category', form.category);
//       formData.append('color', form.color);
//       formData.append('isSustainable', form.isSustainable);
//       formData.append('image', selectedFile); // Important: actual file

//       const newItem = await addNewItem(formData); // call your backend service
//       // Prepend backend URL to image
//       newItem.imageUrl = newItem.imageUrl.startsWith('http')
//         ? newItem.imageUrl
//         : `${BACKEND_URL}${newItem.imageUrl}`;

//       onAddItem(newItem);

//       setForm({ name: '', category: categories[0], color: colors[0], isSustainable: false });
//       setSelectedFile(null);
//       setFilePreview(null);
//       onClose();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to upload item.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
//       <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-2xl font-bold text-gray-800">Add New Item</h2>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl leading-none">&times;</button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Image Upload */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Upload Item Picture</label>
//             <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden mb-2">
//               {filePreview ? <img src={filePreview} alt="Preview" className="w-full h-full object-cover" /> : <p className="text-gray-500">No image selected</p>}
//             </div>
//             <input type="file" onChange={handleFileChange} accept="image/*" className="w-full p-2 border border-gray-300 rounded-lg" />
//           </div>

//           {/* Name, Category, Color, Sustainable */}
//           <input type="text" name="name" placeholder="Item Name" value={form.name} onChange={handleChange} required className="w-full p-2 border rounded-lg" />
          
//           <select name="category" value={form.category} onChange={handleChange} className="w-full p-2 border rounded-lg">
//             {categories.map(c => <option key={c} value={c}>{c}</option>)}
//           </select>

//           <select name="color" value={form.color} onChange={handleChange} className="w-full p-2 border rounded-lg">
//             {colors.map(c => <option key={c} value={c}>{c}</option>)}
//           </select>

//           <div className="flex items-center">
//             <input type="checkbox" name="isSustainable" checked={form.isSustainable} onChange={handleChange} className="mr-2" />
//             <label>Sustainable Item</label>
//           </div>

//           <button type="submit" disabled={loading} className="w-full py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600">
//             {loading ? "Uploading & Saving..." : "Save Item"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddItemModal;

// src/components/AddItemModal.jsx



import React, { useState } from 'react';
import { addNewItem } from '../services/wardrobeService';

const BACKEND_URL = "http://localhost:5006"; // update if deployed
const colors = ["Black", "White", "Blue", "Red", "Green", "Yellow", "Pink", "Beige", "Grey", "Multi"];

const AddItemModal = ({ isVisible, onClose, onAddItem, categories }) => {
  const [form, setForm] = useState({
    name: '',
    category: categories[0],
    color: colors[0],
    isSustainable: false,
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isVisible) return null;

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleFileChange = e => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!selectedFile || !form.name.trim()) {
      alert("Please select a picture and give the item a name.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('category', form.category);
      formData.append('color', form.color);
      formData.append('isSustainable', form.isSustainable);
      formData.append('image', selectedFile); // send actual file

      const newItem = await addNewItem(formData);
      // Prepend backend URL if needed
      newItem.imageUrl = newItem.imageUrl.startsWith('http')
        ? newItem.imageUrl
        : `${BACKEND_URL}${newItem.imageUrl}`;

      onAddItem(newItem);
      setForm({ name: '', category: categories[0], color: colors[0], isSustainable: false });
      setSelectedFile(null);
      setFilePreview(null);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to upload item.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Add New Item</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Item Picture</label>
            <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden mb-2">
              {filePreview ? <img src={filePreview} alt="Preview" className="w-full h-full object-cover" /> : <p className="text-gray-500">No image selected</p>}
            </div>
            <input type="file" onChange={handleFileChange} accept="image/*" className="w-full p-2 border border-gray-300 rounded-lg" />
          </div>

          {/* Name */}
          <input type="text" name="name" placeholder="Item Name" value={form.name} onChange={handleChange} required className="w-full p-2 border rounded-lg" />

          {/* Category */}
          <select name="category" value={form.category} onChange={handleChange} className="w-full p-2 border rounded-lg">
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          {/* Color */}
          <select name="color" value={form.color} onChange={handleChange} className="w-full p-2 border rounded-lg">
            {colors.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          {/* Sustainable */}
          <div className="flex items-center">
            <input type="checkbox" name="isSustainable" checked={form.isSustainable} onChange={handleChange} className="mr-2" />
            <label>Sustainable Item</label>
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading} className="w-full py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600">
            {loading ? "Uploading & Saving..." : "Save Item"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddItemModal;
