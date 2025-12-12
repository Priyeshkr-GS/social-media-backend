const User = require("../models/User");

// Follow User
exports.followUser = async (req, res, next) => {
  try {
    const userToFollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToFollow) {
      return res.status(404).json({ message: "User not found" });
    }

    if (userToFollow.id === currentUser.id) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    if (currentUser.following.includes(userToFollow.id)) {
      return res.status(400).json({ message: "Already following this user" });
    }

    userToFollow.followers.push(currentUser.id);
    currentUser.following.push(userToFollow.id);

    await userToFollow.save();
    await currentUser.save();

    res.status(200).json({ message: "User followed successfully" });
  } catch (err) {
    next(err);
  }
};

// Unfollow User
exports.unfollowUser = async (req, res, next) => {
  try {
    const userToUnfollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToUnfollow) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!currentUser.following.includes(userToUnfollow.id)) {
      return res
        .status(400)
        .json({ message: "You are not following this user" });
    }

    userToUnfollow.followers.pull(currentUser.id);
    currentUser.following.pull(userToUnfollow.id);

    await userToUnfollow.save();
    await currentUser.save();

    res.status(200).json({ message: "User unfollowed successfully" });
  } catch (err) {
    next(err);
  }
};

// Get Followers List
exports.getFollowers = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate(
      "followers",
      "name username email"
    );

    res.status(200).json({
      success: true,
      followers: user.followers,
    });
  } catch (err) {
    next(err);
  }
};

// Get Following List
exports.getFollowing = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate(
      "following",
      "name username email"
    );

    res.status(200).json({
      success: true,
      following: user.following,
    });
  } catch (err) {
    next(err);
  }
};
exports.feed = async (req, res, next) => {
  try {
    const currentUser = await User.findById(req.user.id);
    if (!currentUser) {
      return res.status(404).json({ message: "user not found" });
    }

    const followingIds = currentUser.following;

    // Pagination values from query params
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 10; // default limit = 10
    const skip = (page - 1) * limit;

    const posts = await Post.find(
      { user: { $in: followingIds } },
      { isDeleted: false }
    )
      .populate("user", "name username email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPosts = await Post.countDocuments({
      user: { $in: followingIds },
    });

    res.status(200).json({
      success: true,
      page,
      totalPages: Math.ceil(totalPosts / limit),
      count: posts.length,
      posts,
    });
  } catch (err) {
    next(err);
  }
};

// Get Suggested Users (optional but useful)
exports.getSuggestedUsers = async (req, res, next) => {
  try {
    const currentUser = await User.findById(req.user.id);

    const alreadyFollowing = currentUser.following.map((id) => id.toString());
    alreadyFollowing.push(req.user.id); // exclude yourself

    const suggestions = await User.find({
      _id: { $nin: alreadyFollowing },
    }).select("name username email");

    res.status(200).json({
      success: true,
      suggestions,
    });
  } catch (err) {
    next(err);
  }
};
