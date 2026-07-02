import Joi from "joi";

// 🟢 Schema لإنشاء بوست جديد
const createPostSchema = Joi.object({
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
const updatePostSchema = Joi.object({
  title: Joi.string().min(3).optional(),
  content: Joi.string().min(10).optional(),
});

// Middleware لإنشاء بوست
export const validateCreatePost = (req, res, next) => {
  const { error } = createPostSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

// Middleware لتحديث بوست
export const validateUpdatePost = (req, res, next) => {
  const { error } = updatePostSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};
