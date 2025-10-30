import React, { useContext, useState, useEffect } from "react";
import { BlogContext } from "../src/store/BlogContext";

const BlogList = () => {
  const { blogs, setBlogs } = useContext(BlogContext);
  const [newComment, setNewComment] = useState({});
  const [showForm, setShowForm] = useState({});

  useEffect(() => {
    // Fetch the blog list when the component mounts
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/blogs");
      const data = await res.json();
      setBlogs(data.blogs);
    } catch (err) {
      console.error("Error fetching blogs:", err);
    }
  };

  const handleInputChange = (e, blogId) => {
    setNewComment({
      ...newComment,
      [blogId]: {
        ...newComment[blogId],
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleCommentSubmit = async (e, blogId) => {
    e.preventDefault();
    const commentData = newComment[blogId];
    if (!commentData?.username || !commentData?.content) return;

    try {
      const res = await fetch(
        `http://localhost:3000/api/blogs/${blogId}/comment`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: commentData.username,
            content: commentData.content,
          }),
        }
      );

      const data = await res.json();
      alert("Comment added!");
      fetchBlogs(); // Refresh the blog list after adding a comment
      setNewComment((prev) => ({ ...prev, [blogId]: {} }));
      setShowForm((prev) => ({ ...prev, [blogId]: false }));
    } catch (err) {
      console.error("Error submitting comment:", err);
    }
  };

  const handleLike = async (blogId) => {
    try {
      // Send PUT request to like the blog
      const res = await fetch(
        `http://localhost:3000/api/blogs/${blogId}/like`,
        {
          method: "PUT",
        }
      );

      const data = await res.json();
      if (data.status) {
        // After liking, fetch the blogs again to get updated data
        fetchBlogs();
      }
    } catch (err) {
      console.error("Error liking blog:", err);
    }
  };

  const handleDelete = async (blogId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3000/api/blogs/${blogId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (data.status) {
        alert("Blog deleted!");
        fetchBlogs(); // Refresh blog list
      }
    } catch (err) {
      console.error("Error deleting blog:", err);
    }
  };

  if (!blogs.length) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <h2 className="text-3xl font-bold text-gray-400">No Blogs Yet</h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogs.map((blog) => (
        <div
          key={blog._id}
          className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-200"
        >
          <h2 className="text-xl font-bold text-blue-700 mb-2">{blog.title}</h2>
          <p className="text-gray-700 text-sm mb-4">
            {blog.content.length > 120
              ? blog.content.slice(0, 120) + "..."
              : blog.content}
          </p>
          <div className="text-sm text-gray-500 mb-4">
            ✍️ Author: {blog.author}
          </div>

          {blog.comments?.length > 0 && (
            <div className="bg-gray-50 rounded-md p-4 border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">
                💬 Comments:
              </h3>
              <ul className="space-y-2">
                {blog.comments.map((comment) => (
                  <li
                    key={comment.id}
                    className="text-sm text-gray-700 border-b pb-2 last:border-b-0"
                  >
                    <p>
                      <span className="font-semibold">{comment.username}</span>{" "}
                      said:
                    </p>
                    <p className="text-gray-600 italic">"{comment.content}"</p>
                    <p className="text-xs text-gray-400">🆔 ID: {comment.id}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Like Button */}
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={() => handleLike(blog._id)}
              className="flex items-center space-x-2 text-sm text-gray-500"
            >
              <span>👍 {blog.like || 0} Likes</span>
            </button>

            <button
              onClick={() => handleDelete(blog._id)}
              className="text-red-500 hover:underline text-sm"
            >
              🗑️ Delete
            </button>

            {/* Toggle Button */}
            <button
              onClick={() =>
                setShowForm((prev) => ({
                  ...prev,
                  [blog._id]: !prev[blog._id],
                }))
              }
              className="text-blue-600 hover:underline text-sm"
            >
              💬 {showForm[blog._id] ? "Hide" : "Add"} Comment
            </button>
          </div>

          {/* Comment Form (Shown Only When Toggled) */}
          {showForm[blog._id] && (
            <form
              onSubmit={(e) => handleCommentSubmit(e, blog._id)}
              className="mt-4 space-y-2"
            >
              <input
                type="text"
                name="username"
                value={newComment[blog._id]?.username || ""}
                onChange={(e) => handleInputChange(e, blog._id)}
                placeholder="Your Name"
                className="w-full border px-3 py-2 rounded-md bg-gray-50 text-sm"
                required
              />
              <textarea
                name="content"
                value={newComment[blog._id]?.content || ""}
                onChange={(e) => handleInputChange(e, blog._id)}
                placeholder="Your Comment"
                className="w-full border px-3 py-2 rounded-md bg-gray-50 text-sm"
                required
              ></textarea>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md"
              >
                Post Comment
              </button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
};

export default BlogList;
