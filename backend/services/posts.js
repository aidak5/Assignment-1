const Post = require("../models/post");

async function createPost(data) {
  return await Post.create(data);
}

async function listPosts() {
  return await Post.find().sort({ createdAt: -1 });
}

async function getPost(id) {
  return await Post.findById(id);
}

async function updatePost(id, data) {
  return await Post.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
}

async function deletePost(id) {
  return await Post.findByIdAndDelete(id);
}

module.exports = {
  createPost,
  listPosts,
  getPost,
  updatePost,
  deletePost,
};