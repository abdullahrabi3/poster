import authRouter from "./Modules/Auth/auth.controller.js";
import postRouter from "./Modules/post/post.controller.js";
import connectDB from "./DB/connection.js";
import dotenv from "dotenv";

dotenv.config();

const bootstrap = async (app, express) => {
  await connectDB();

  app.use(express.json());

  app.use("/auth", authRouter);
  app.use("/posts", postRouter);

  // 404 handler
  app.all("/*dummy", (req, res) => {
    return res.status(404).json({ message: "404 Not Found" });
  });

  // Error handler
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error" });
  });
};

export default bootstrap;
