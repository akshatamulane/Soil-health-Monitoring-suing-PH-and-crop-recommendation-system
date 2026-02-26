// src/pages/HomePage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/farmer-hero.jpg";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Farmer and crops"
        className="w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Welcome to Smart Farming 🌱
        </h1>
        <p className="text-lg md:text-2xl text-gray-200 mb-6 max-w-xl">
          Monitor your soil, track readings, and get crop recommendations to maximize your yield.
        </p>
        <div className="flex space-x-4">
          <button
            onClick={() => navigate("/register")}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}


