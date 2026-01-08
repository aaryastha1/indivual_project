// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import HomePage from "../pages/homepage"; // landing page
// import Login from "../pages/Login";
// import Register from "../pages/Register";
// import Dashboard from "../pages/Dashboard";
// import Closet from "../pages/Closet";
// import MainLayout from "../layouts/MainLayout";
// import PrivateRoute from "../auth/PrivateRoute";
// import Wardrobe from "../components/wardrobe";

// const AppRouter = () => {
//   return (
//     // AppRouter.jsx
// <BrowserRouter>
//   <Routes>
//     <Route path="/" element={<HomePage />} />
//     <Route path="/login" element={<Login />} />
//     <Route path="/register" element={<Register />} />

//     {/* Protected routes */}
//     <Route element={<PrivateRoute />}>
//       <Route element={<MainLayout />}>
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/closet" element={<Closet />} />
//         <Route path="/wardrobe" element={<Wardrobe />} />
//       </Route>
//     </Route>

//     {/* Optional catch-all for truly unknown routes */}
//     <Route path="*" element={<Navigate to="/" />} />
//   </Routes>
// </BrowserRouter>

//   );
// };

// export default AppRouter;




import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/homepage"; // landing page
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Closet from "../pages/Closet";
import MainLayout from "../layouts/MainLayout";
import PrivateRoute from "../auth/PrivateRoute";
import Wardrobe from "../components/wardrobe";
import Chat from "../components/Chat";
import Outfits from "../pages/outfit"; // ⭐ NEW: Import the Chat component

const AppRouter = () => {
  return (
    // AppRouter.jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    {/* Protected routes */}
    <Route element={<PrivateRoute />}>
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/closet" element={<Closet />} />
        <Route path="/wardrobe" element={<Wardrobe />} />
        {/* ⭐ NEW: Route for the Chat Assistant */}
        <Route path="/chat" element={<Chat />} /> 
<Route path="/outfits" element={<Outfits />} />
      </Route>
    </Route>

    {/* Optional catch-all for truly unknown routes */}
    <Route path="*" element={<Navigate to="/" />} />
  </Routes>
</BrowserRouter>

  );
};

export default AppRouter;