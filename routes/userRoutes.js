const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
  getSuggestedUsers,
  feed,
} = require("../controllers/usercontroller");

router.put("/follow/:id", auth, followUser);
router.put("/unfollow/:id", auth, unfollowUser);

router.get("/followers", auth, getFollowers);
router.get("/following", auth, getFollowing);

router.get("/suggestions", auth, getSuggestedUsers);
router.get("/feed", auth, feed);

module.exports = router;
