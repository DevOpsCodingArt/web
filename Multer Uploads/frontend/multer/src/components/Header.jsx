import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between px-6 py-4 bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="flex items-center gap-2">
        <img src="/vite.svg" alt="Logo" className="h-8 w-8" />
        <span className="font-bold text-xl text-gray-800">MulterApp</span>
      </div>
      <nav className="flex gap-6">
        <Link to="/" className="text-gray-700 hover:text-blue-500 font-medium">
          Home
        </Link>
        <Link
          to="/profile"
          className="text-gray-700 hover:text-blue-500 font-medium"
        >
          Profile
        </Link>
      </nav>
      <div className="flex items-center">
        <img
          src="https://i.pravatar.cc/40"
          alt="Profile"
          className="h-10 w-10 rounded-full border-2 border-blue-500"
        />
      </div>
    </header>
  );
}
