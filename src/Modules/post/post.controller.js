import { Router } from "express";
import * as postServices from "./post.services.js";
import { asyncHandler } from "../../Utils/asyncHandler.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import { validateCreatePost, validateUpdatePost } from "../../middlewares/post.middleware.js";

const router = Router();

// 🟢 Get all posts
router.get("/", asyncHandler(postServices.getPosts));

// 🟡 Create post (محمي بالـ validation)
router.post("/", authMiddleware, validateCreatePost, asyncHandler(postServices.createPost));

// 🔵 Update post (محمي بالـ validation)
router.put("/:id", authMiddleware, validateUpdatePost, asyncHandler(postServices.updatePost));

// 🔴 Delete post
router.delete("/:id", authMiddleware, asyncHandler(postServices.deletePost));

export default router;
