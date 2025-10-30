import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "../components/NavBar";
import Home from "../components/Home";
import CreateBlog from "../components/CreateBlog";
import { BlogProvider } from "./store/BlogContext";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <BlogProvider>
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-blog" element={<CreateBlog />} />
          </Routes>
        </BlogProvider>
      </BrowserRouter>
    </>
  );
};

export default App;
