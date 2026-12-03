const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const client = new MongoClient("mongodb://127.0.0.1:27017");

async function start() {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("testdb");
    const collection = db.collection("messages");

    await collection.updateOne(
        { id: 1 },
        { $set: { message: "Hello from MongoDB!" } },
        { upsert: true }
    );

    app.get("/", async (req, res) => {
        const data = await collection.findOne({ id: 1 });
        res.json(data);
    });

    app.listen(3000, "0.0.0.0", () => {
        console.log("Server running on port 3000");
    });
}

start().catch(console.error);