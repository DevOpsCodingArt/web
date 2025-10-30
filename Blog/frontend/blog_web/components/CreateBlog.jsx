import React, { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BlogContext } from "../src/store/BlogContext";

const CreateBlog = () => {
  const titleRef = useRef();
  const contentRef = useRef();
  const authorRef = useRef();
  const navigate = useNavigate();
  const { addBlog } = useContext(BlogContext);

  const handleCreateBlog = async (e) => {
    e.preventDefault();
    const title = titleRef.current.value;
    const content = contentRef.current.value;
    const author = authorRef.current.value;

    fetch("http://localhost:3000/api/blogs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
        author,
      }),
    })
      .then((res) => res.json())
      .then((resJson) => {
        addBlog(resJson.blog);
        titleRef.current.value = "";
        contentRef.current.value = "";
        authorRef.current.value = "";
        navigate("/");
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <div className="w-full h-[90vh] flex flex-col space-y-2 mt-20 text-xl items-center">
      <h2 className="font-bold text-2xl uppercase">Pour Your heart Out</h2>
      <form
        action="#"
        onSubmit={handleCreateBlog}
        className="flex flex-col w-5/12 space-y-4"
      >
        <input
          className="border-1 bg-gray-100 px-4 py-2 rounded-sm"
          type="text"
          ref={titleRef}
          name="title"
          id="title"
          placeholder="Enter the Blog Title"
        />
        <textarea
          className="border-1 bg-gray-100 px-4 py-2 rounded-sm"
          name="content"
          ref={contentRef}
          id="content"
          placeholder="Enter the Blog Content"
        ></textarea>
        <input
          className="border-1 bg-gray-100 px-4 py-2 rounded-sm"
          ref={authorRef}
          type="text"
          name="author"
          id="author"
          placeholder="Author"
        />
        <button
          className="w-5/12 m-auto text-center font-medium bg-blue-600 py-2 text-white rounded-md "
          type="submit"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default CreateBlog;
