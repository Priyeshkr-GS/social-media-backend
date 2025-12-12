const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  createPost,
  getAllPosts,
  getUserPosts,
  likePost,
  unlikePost,
  addComment,
  deleteComment,
  updatePost,
  deletePost,
} = require("../controllers/postcontroller");

router.post("/", auth, upload.single("image"), createPost);
router.get("/", getAllPosts);
router.get("/user/:id", getUserPosts);

router.put("/:id/like", auth, likePost);
router.put("/:id/unlike", auth, unlikePost);

router.post("/:id/comment", auth, addComment);
router.delete("/:id/comment/:commentId", auth, deleteComment);

router.put("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);

module.exports = router;
