const express = require("express");
const router = express.Router();

const { signup, login } = require("../controllers/authcontroller");
const { signupLimiter, loginLimiter } = require("../middleware/limiters");

router.post("/signup", signupLimiter, signup);
router.post("/login", loginLimiter, login);

module.exports = router;
