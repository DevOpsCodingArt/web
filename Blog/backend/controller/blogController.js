const blogSchema = require("../Model/blogSchema")



exports.getBlogs = async (req, res, next) => {
  try {
    const blogs = await blogSchema.find()
    res.status(200).json({ status: "success", blogs })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}



exports.create = async (req, res, next) => {
  const { title, content, author } = req.body;

  try {
    const blog = new blogSchema({ title, content, author })
    await blog.save()
    res.status(201).json({ status: "success", blog })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}



exports.delete = async (req, res, next) => {
  const { id } = req.params;

  try {

    await blogSchema.findByIdAndDelete(id)
    res.status(200).json({ status: "success", message: "Blog Deleted Successfully" })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}



exports.like = async (req, res, next) => {
  const { id } = req.params;

  try {

    const blog = await blogSchema.findById(id)
    if (!blog) {
      return res.status(404).json({ message: "Blog Not Found" })

    }
    blog.like += 1
    await blog.save()
    res.status(201).json({ status: true, blog })


  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


exports.comment = async (req, res, next) => {
  const { id } = req.params;
  const { username, content } = req.body
  if (!id || !username || !content) {
    return res.status(404).json({ status: "error", message: "Blog Not Found" })
  }
  try {

    const blog = await blogSchema.findById(id)
    if (!blog) {
      return res.status(404).json({ status: "error", message: "Blog Not Found" })

    }
    blog.comments.push({ username, content })
    await blog.save()
    res.status(201).json({ status: "success", blog })


  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.delete = async (req, res, next) => {
  const { id } = req.params

  try {
    const blog = await blogSchema.findByIdAndDelete(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog Not Found" })
    }
    return res.status(200).json({ status: true, message: "Blog Deleted Successfully" })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }


}