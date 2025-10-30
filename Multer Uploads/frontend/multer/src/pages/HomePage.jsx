import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 pt-24 pb-16">
      <section className="max-w-xl w-full bg-white bg-opacity-80 rounded-xl shadow-lg p-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Welcome to MulterApp
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-6">
          A modern React app for profile management and uploads. Experience
          seamless UI and fast performance.
        </p>
        <Link to="/profile">
          <button className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition font-semibold text-lg">
            Get Started
          </button>
        </Link>
      </section>
    </main>
  );
}
