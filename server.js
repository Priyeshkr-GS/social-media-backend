const express = require("express");
require("dotenv").config();
const { globalLimiter } = require("./middleware/limiters");
const cors = require("cors");
const ConnectDB = require("./config/db");
const authRouter = require("./routes/auth");
const postRouter = require("./routes/posts");
const authMiddleware = require("./middleware/authMiddleware");
const userRouter = require("./routes/userRoutes");
const app = express();
ConnectDB();
app.use(globalLimiter);
app.use(express.json());
app.use(cors());

app.use("/auth", authMiddleware, authRouter);
app.use("/posts", postRouter);
app.use("/api/users", userRouter);
app.use("/uploads",express.static("uploads"));

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
