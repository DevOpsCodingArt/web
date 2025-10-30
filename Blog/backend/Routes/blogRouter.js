const express = require("express")
const blogRouter = express.Router()
const blogController = require("../controller/blogController")

blogRouter.get("/blogs", blogController.getBlogs)
blogRouter.post("/blogs", blogController.create)
blogRouter.delete("/blogs/:id", blogController.delete)
blogRouter.put("/blogs/:id/like", blogController.like)
blogRouter.put("/blogs/:id/comment", blogController.comment)
blogRouter.delete("/blogs/:id", blogController.delete)


module.exports = blogRouter