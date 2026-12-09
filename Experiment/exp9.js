// Experiment 9: REST API using Express.js and MongoDB
// Setup: npm install express mongodb
// Make sure MongoDB is running locally.
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

const client = new MongoClient("mongodb://127.0.0.1:27017");
let students;

app.post("/students", async (req, res) => {
    try {
        const result = await students.insertOne(req.body);
        res.status(201).json({ message: "Student added", id: result.insertedId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/students", async (req, res) => {
    try {
        res.json(await students.find().toArray());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/students/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }
        const result = await students.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        if (!result.matchedCount) return res.status(404).json({ message: "Student not found" });
        res.json({ message: "Student updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/students/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }
        const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });
        if (!result.deletedCount) return res.status(404).json({ message: "Student not found" });
        res.json({ message: "Student deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

async function start() {
    try {
        await client.connect();
        students = client.db("studentDB").collection("students");
        app.listen(3000, () => console.log("REST API running at http://localhost:3000"));
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
    }
}
start();