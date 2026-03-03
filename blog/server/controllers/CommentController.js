
module.exports.addComment = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' })
    }

    const comment = {
      userId: req.user._id,
      text: req.body.text,
    }

    blog.comments.push(comment)
    await blog.save()

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      comments: blog.comments,
    })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

module.exports.viewComments = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)
      .populate('comments.userId', 'name email')

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' })
    }

    res.status(200).json({
      success: true,
      comments: blog.comments,
    })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}


module.exports.deleteComment = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' })
    }

    const comment = blog.comments.id(req.params.commentId)
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' })
    }

    // Only owner of comment or blog owner can delete
    if (comment.userId.toString() !== req.user._id.toString() &&
        blog.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' })
    }

    comment.remove()
    await blog.save()

    res.status(200).json({ success: true, message: 'Comment deleted successfully' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}


module.exports.updateComment = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' })
    }

    const comment = blog.comments.id(req.params.commentId)
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' })
    }

    // Only owner of comment can update
    if (comment.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' })
    }

    comment.text = req.body.text || comment.text
    await blog.save()

    res.status(200).json({
      success: true,
      message: 'Comment updated successfully',
      comment,
    })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}


module.exports.addReply = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.blogId)
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' })
    }

    const comment = blog.comments.id(req.params.commentId)
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' })
    }

    const reply = {
      userId: req.user._id,
      text: req.body.text,
    }

    comment.replies.push(reply)
    await blog.save()

    res.status(201).json({
      success: true,
      message: 'Reply added successfully',
      replies: comment.replies,
    })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}


module.exports.viewReplies = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.blogId)
      .populate('comments.replies.userId', 'name email')

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' })
    }

    const comment = blog.comments.id(req.params.commentId)
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' })
    }

    res.status(200).json({
      success: true,
      replies: comment.replies,
    })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}


module.exports.deleteReply = async (req, res) => {
  try {
    const blog = await BlogModel.findById(req.params.blogId)
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog not found' })
    }

    const comment = blog.comments.id(req.params.commentId)
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' })
    }

    const reply = comment.replies.id(req.params.replyId)
    if (!reply) {
      return res.status(404).json({ success: false, message: 'Reply not found' })
    }

    // Only reply owner or blog owner can delete
    if (reply.userId.toString() !== req.user._id.toString() &&
        blog.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' })
    }

    reply.remove()
    await blog.save()

    res.status(200).json({ success: true, message: 'Reply deleted successfully' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

