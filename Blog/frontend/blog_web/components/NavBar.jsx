import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="w-full h-[10vh] bg-blue-950 text-white flex justify-center items-center font-bold text-xl space-x-12 uppercase ">
      <Link className="hover:opacity-50 active:scale-90" to="/">
        Home
      </Link>
      <Link className="hover:opacity-50 active:scale-90" to="/create-blog">
        Create Blog
      </Link>
    </nav>
  );
};

export default NavBar;
