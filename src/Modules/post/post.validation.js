import Joi from "joi";

// 🟢 Schema لإنشاء بوست جديد
export const createPostSchema = Joi.object({
  title: Joi.string().min(3).required().messages({
    "string.empty": "Title is required",
    "string.min": "Title must be at least 3 characters",
  }),
  content: Joi.string().min(10).required().messages({
    "string.empty": "Content is required",
    "string.min": "Content must be at least 10 characters",
  }),
});

// 🔵 Schema لتحديث بوست
export const updatePostSchema = Joi.object({
  title: Joi.string().min(3).optional(),
  content: Joi.string().min(10).optional(),
});
