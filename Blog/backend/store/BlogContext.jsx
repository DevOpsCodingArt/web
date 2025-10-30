import { createContext } from "react";
import BlogReducer from "./BlogReducer";

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [blogs, dispatch] = useReducer(BlogReducer, []);

  const setBlog = (blog) => {
    dispatch({
      type: "SET_BLOG",
      payload: {
        blogs,
      },
    });
  };

  const addBlog = (blog) => {
    dispatch({
      type: "ADD_BLOG",
      payload: {
        blog,
      },
    });
  };

  const deleteBlog = (blog) => {
    dispatch({
      type: "DELETE_BLOG  ",
      payload: {
        blog,
      },
    });
  };

  const updateBlog = (blog) => {
    dispatch({
      type: "UPDATE_BLOG",
      payload: {
        blog,
      },
    });
  };

  return (
    <BlogContext.Provider
      value={(blogs, addBlog, setBlog, deleteBlog, updateBlog)}
    >
      {children}
    </BlogContext.Provider>
  );
};
