import React from "react";
import { Link } from "react-router-dom";
import { FaEnvelopeOpenText } from "react-icons/fa";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white rounded-3xl shadow-lg p-10 flex flex-col items-center max-w-lg w-full">
        <FaEnvelopeOpenText className="text-blue-500 text-6xl mb-4" />
        <h1 className="text-4xl font-bold mb-2 text-gray-800">
          Welcome to Email Verification
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Secure your account with email verification. Register or login to get
          started.
        </p>
        <div className="flex gap-4">
          <Link
            to="/register"
            className="px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition"
          >
            Register
          </Link>
          <Link
            to="/login"
            className="px-6 py-2 bg-gray-200 text-blue-500 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
