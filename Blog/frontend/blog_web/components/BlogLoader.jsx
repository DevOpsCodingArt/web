import { useContext, useEffect, useState } from "react";
import { BlogContext } from "../src/store/BlogContext";

const BlogLoader = ({ children }) => {
  const { setBlogs } = useContext(BlogContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:3000/api/blogs")
      .then((res) => res.json())
      .then((resjson) => setBlogs(resjson.blogs))
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {loading && <h1>Loading ..............</h1>}
      {error && <h1>Error While Loading Blogs .....</h1>}
      {!loading && !error && children}
    </>
  );
};

export default BlogLoader;
