const test = require("node:test");
const assert = require("node:assert/strict");
const Post = require("../models/post");
const { createPost } = require("../services/posts");

test("Create a new blog post", async (t) => {
  const data = {
    title: "First Post",
    author: "Aida",
    content: "This is my first blog post.",
  };

  t.mock.method(Post, "create", async (data) => data);

  const post = await createPost(data);

  assert.equal(post.title, "First Post");
  assert.equal(post.author, "Aida");
  assert.equal(post.content, "This is my first blog post.");
});