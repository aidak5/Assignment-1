const express = require("express");
const mongoose = require("mongoose");
const postRoutes = require("./routes/posts");

const app = express();

app.use(express.json());
app.use("/api/posts", postRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Hello from MongoDB!" });
});

async function start() {
  await mongoose.connect("mongodb://127.0.0.1:27017/testdb");

  console.log("Connected to MongoDB");

  app.listen(3000, "0.0.0.0", () => {
    console.log("Server running on port 3000");
  });
}

start().catch(console.error);