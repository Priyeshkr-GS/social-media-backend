const jwt = require("jsonwebtoken");
module.exports = (req, res, next) => {
  const authheader = req.headers.authorization;
  if (!authheader || !authheader.startsWith("Bearer ")) {
    return res.json({ message: "authorization denied" });
  }
  const token = authheader.split("")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    return res.status(401).json({ message: "token is not valid" });
  }
};
