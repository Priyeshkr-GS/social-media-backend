// const Post = require("../models/Post");
// const authMiddleware = require("../middleware/authMiddleware");
const Post = require("../models/Post");

// Create a Post
exports.createPost = async (req, res, next) => {
  try {
    
  
    const { caption } = req.body;

    if (!caption) {
      return res.status(400).json({ message: "Caption is required" });
    }

    const post = await Post.create({
      user: req.user.id,
      caption,
      image:req.file ? req.file.filename : null,
    });

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      post,
    });
  } catch (err) {
    next(err);
  }
};

// Get All Posts
exports.getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({ isDeleted: false })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      posts,
    });
  } catch (err) {
    next(err);
  }
};

// Get Posts of a Specific User
exports.getUserPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({ user: req.params.id }, { isDeleted: false })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      posts,
    });
  } catch (err) {
    next(err);
  }
};

// Like a Post
exports.likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.likes.includes(req.user.id)) {
      return res.status(400).json({ message: "You already liked this post" });
    }

    post.likes.push(req.user.id);
    await post.save();

    res.status(200).json({
      success: true,
      message: "Post liked",
      likesCount: post.likes.length,
    });
  } catch (err) {
    next(err);
  }
};

// Unlike a Post
exports.unlikePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (!post.likes.includes(req.user.id)) {
      return res.status(400).json({ message: "Post not liked yet" });
    }

    post.likes.pull(req.user.id);
    await post.save();

    res.status(200).json({
      success: true,
      message: "Post unliked",
      likesCount: post.likes.length,
    });
  } catch (err) {
    next(err);
  }
};

// Add Comment
exports.addComment = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text)
      return res.status(400).json({ message: "Comment text required" });

    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({
      user: req.user.id,
      text,
    });

    await post.save();

    res.status(200).json({
      success: true,
      message: "Comment added",
      comments: post.comments,
    });
  } catch (err) {
    next(err);
  }
};

// Delete Comment
exports.deleteComment = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = post.comments.find(
      (c) => c._id.toString() === req.params.commentId
    );

    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (comment.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    post.comments.pull(comment._id);
    await post.save();

    res.status(200).json({
      success: true,
      message: "Comment deleted",
      comments: post.comments,
    });
  } catch (err) {
    next(err);
  }
};

// Update Post
exports.updatePost = async (req, res, next) => {
  try {
    const { caption } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    post.caption = caption;
    await post.save();

    res.status(200).json({
      success: true,
      message: "Post updated",
      post,
    });
  } catch (err) {
    next(err);
  }
};

// Delete Post
exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const deleted = post.toObject();
    post.isDeleted = true;
    await post.save();

    res.status(200).json({
      success: true,
      message: "Post deleted",
      deleted,
    });
  } catch (err) {
    next(err);
  }
};
