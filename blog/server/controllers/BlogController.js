const BlogModel = require('../models/BlogModel')
const cloudinary = require('cloudinary').v2
const fs = require('fs')

//create blog
module.exports.createBlog = async (req, res) => {
  try {
    const { title, description } = req.body
    const userId = req.user._id

    if (!title || !description || !req.file) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      })
    }

    //image upload by cloudinary
    const imageUpload = await cloudinary.uploader.upload(req.file.path,{ 
        folder: 'blogs' 
    })

    //create new blog
    const newBlog = await BlogModel.create({
      title,
      description,
      image: {
        public_id: imageUpload.public_id,
        url: imageUpload.secure_url,
      },
      userId,
    })

    //res send postman
    res.status(201).json({
        success: true,
        message: 'Blog created successfully',
        blog: newBlog,
    })
  } catch (err) {
        res.status(500).json({
        success: false,
        message: err.message,
        })
  }
}

//view all blogs
module.exports.viewBlog = async (req, res) => {
  try {
    const blogs = await BlogModel.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({
        success: true,
        blogs,
    })
  } catch (err) {
        res.status(500).json({
        success: false,
        message: err.message,
        })
  }
}

//delete blog
module.exports.deleteBlog = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found',
      })
    }

    // delete image from cloudinary
    if (blog.image?.public_id) {
      await cloudinary.uploader.destroy(blog.image.public_id)
    }

    await blog.deleteOne()

    res.status(200).json({
      success: true,
      message: 'Blog deleted successfully',
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

//update blog
module.exports.updateBlog = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found',
      })
    }

    

    blog.title = req.body.title || blog.title
    blog.description = req.body.description || blog.description

    // update image if exists
    if (req.file) {
      if (blog.image?.public_id) {
        await cloudinary.uploader.destroy(blog.image.public_id)
      }

      const imageUpload = await cloudinary.uploader.upload(
        req.file.path,
        { folder: 'blogs' }
      )

      fs.unlinkSync(req.file.path)

      blog.image = {
        public_id: imageUpload.public_id,
        url: imageUpload.secure_url,
      }
    }

    await blog.save()

    res.status(200).json({
      success: true,
      message: 'Blog updated successfully',
      blog,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

//like blog
module.exports.likeUser = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)
    const userId = req.user._id

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found',
      })
    }

    if (!blog.likes.includes(userId)) {
      blog.likes.push(userId)
      blog.dislikes.pull(userId)
    }

    await blog.save()

    res.status(200).json({
      success: true,
      message: 'Blog liked',
      likes: blog.likes.length,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

//dislike blog
module.exports.dislikeUser = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)
    const userId = req.user._id

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found',
      })
    }

    if (!blog.dislikes.includes(userId)) {
      blog.dislikes.push(userId)
      blog.likes.pull(userId)
    }

    await blog.save()

    res.status(200).json({
      success: true,
      message: 'Blog disliked',
      dislikes: blog.dislikes.length,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}