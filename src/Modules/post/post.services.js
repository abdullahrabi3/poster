import Post from "../../DB/Models/Post.model.js";

//  Get all posts
export const getPosts = async (req, res, next) => {
  const posts = await Post.find().populate("author", "name email");
  return res.json(posts);
};

//  Create post
export const createPost = async (req, res, next) => {
  const { title, content } = req.body;
  const author = req.user?.id;

  if (!author) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const post = new Post({
    title,
    content,
    author,
  });
  await post.save();
  return res.status(201).json(post);
};

//  Update post
export const updatePost = async (req, res, next) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const userId = req.user?.id;

  const post = await Post.findById(id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  if (!userId || post.author.toString() !== userId) {
    return res.status(403).json({ message: "Not authorized" });
  }

  post.title = title || post.title;
  post.content = content || post.content;
  await post.save();
  return res.json(post);
};

//  Delete post
export const deletePost = async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user?.id;

  const post = await Post.findById(id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  if (!userId || post.author.toString() !== userId) {
    return res.status(403).json({ message: "Not authorized" });
  }

  await post.deleteOne();
  return res.status(204).send();
};
