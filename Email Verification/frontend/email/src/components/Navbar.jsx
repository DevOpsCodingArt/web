import React from "react";
import { Link } from "react-router-dom";
import { FaEnvelopeOpenText } from "react-icons/fa";

const Navbar = () => (
  <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
    <div className="flex items-center gap-2">
      <FaEnvelopeOpenText className="text-blue-500 text-2xl" />
      <span className="font-bold text-xl text-gray-800">
        Email Verification
      </span>
    </div>
    <div className="flex gap-4">
      <Link to="/" className="text-blue-500 font-semibold hover:underline">
        Home
      </Link>
      <Link
        to="/register"
        className="text-blue-500 font-semibold hover:underline"
      >
        Register
      </Link>
      <Link to="/login" className="text-blue-500 font-semibold hover:underline">
        Login
      </Link>
    </div>
  </nav>
);

export default Navbar;
