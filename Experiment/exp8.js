// Experiment 8: MongoDB CRUD - insert 5, find age > 20, update with $set, delete one
// Setup: npm install mongodb
// Make sure MongoDB is running locally before executing.
const { MongoClient } = require("mongodb");

async function main() {
    const client = new MongoClient("mongodb://127.0.0.1:27017");
    try {
        await client.connect();
        const db = client.db("studentDB");
        const students = db.collection("students");

        await students.insertMany([
            { rollno: 1, name: "Rahul", age: 21, branch: "CSE" },
            { rollno: 2, name: "Aman", age: 19, branch: "CSE" },
            { rollno: 3, name: "Rohit", age: 22, branch: "IT" },
            { rollno: 4, name: "Priya", age: 20, branch: "ECE" },
            { rollno: 5, name: "Neha", age: 23, branch: "CSE" }
        ]);
        console.log("Inserted 5 student records.");

        console.log("Students older than 20:");
        console.log(await students.find({ age: { $gt: 20 } }).toArray());

        await students.updateOne(
            { rollno: 1 },
            { $set: { age: 24 } }
        );
        console.log("Updated Rahul's age using $set.");

        await students.deleteOne({ rollno: 2 });
        console.log("Deleted student with rollno 2.");

        console.log("Final records:");
        console.log(await students.find().toArray());
    } catch (error) {
        console.error("MongoDB error:", error.message);
    } finally {
        await client.close();
    }
}

main();