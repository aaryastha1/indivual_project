// src/layouts/MainLayout.jsx

import React from 'react';
import { Outlet } from "react-router-dom";
// 🛑 CHANGE THIS IMPORT to match the file name (Header.jsx)
import Header from "../components/header"; 


const MainLayout = () => {
    // You should also pass the prop needed for the User Icon click
    const handleUserClick = () => {
        console.log("User Profile Clicked.");
    };

    return (
        <div className="min-h-screen flex flex-col">
            {/* 🛑 RENDER the Header component and pass the prop */}
            <Header onAddClick={handleUserClick} />
            
            <main className="flex-grow">
                {/* This renders the Chat, Dashboard, or Wardrobe component */}
                <Outlet />
            </main>
        </div>
    );
};


export default MainLayout;