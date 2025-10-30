import React from "react";
import BlogList from "./BlogList";
import BlogLoader from "./BlogLoader";

const Home = () => {
  return (
    <div>
      <BlogLoader>
        <BlogList />
      </BlogLoader>
    </div>
  );
};

export default Home;
