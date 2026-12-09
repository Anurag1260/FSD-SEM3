// Experiment 7: Create MongoDB database studentDB and collection students
// Setup: npm install mongodb
// Make sure MongoDB is running locally before executing.
const { MongoClient } = require("mongodb");

async function main() {
    const client = new MongoClient("mongodb://127.0.0.1:27017");
    try {
        await client.connect();
        const db = client.db("studentDB");

        // Create collection only if it does not already exist.
        const existing = await db.listCollections({ name: "students" }).toArray();
        if (existing.length === 0) {
            await db.createCollection("students");
            console.log("Collection 'students' created.");
        } else {
            console.log("Collection 'students' already exists.");
        }

        console.log("Database: studentDB");
        console.log("Collections:", await db.listCollections().toArray());
    } catch (error) {
        console.error("MongoDB error:", error.message);
    } finally {
        await client.close();
    }
}

main();