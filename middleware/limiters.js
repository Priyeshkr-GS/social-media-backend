const limiter = require("express-rate-limit");

exports.loginLimiter = limiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: "Too many login attempts. Try again after 15 minutes"
  }
});

exports.signupLimiter = limiter({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: "Too many signup attempts. Try again after 60 minutes"
  }
});

exports.globalLimiter = limiter({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP. Slow down!"
});
