// Experiment 2: File CRUD operations using Node.js fs module
const fs = require("fs");
const fileName = "student.txt";

// CREATE / overwrite
fs.writeFileSync(fileName, "Hello, Student!", "utf8");
console.log("File created.");

// READ
console.log("Content:", fs.readFileSync(fileName, "utf8"));

// UPDATE / append
fs.appendFileSync(fileName, "\\nWelcome to Node.js!", "utf8");
console.log("Updated content:\\n" + fs.readFileSync(fileName, "utf8"));

// DELETE
fs.unlinkSync(fileName);
console.log("File deleted.");