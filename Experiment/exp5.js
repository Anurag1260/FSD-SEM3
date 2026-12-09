// Experiment 5: GET, POST, PUT and DELETE routes using Express
// Setup: npm install express
const express = require("express");
const app = express();
app.use(express.json());

let students = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Aman" }
];

app.get("/students", (req, res) => res.json(students));

app.post("/students", (req, res) => {
    const student = req.body;
    if (!student.id || !student.name) {
        return res.status(400).json({ message: "id and name are required" });
    }
    students.push(student);
    res.status(201).json({ message: "Student added", student });
});

app.put("/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));
    if (!student) return res.status(404).json({ message: "Student not found" });
    if (req.body.name) student.name = req.body.name;
    res.json({ message: "Student updated", student });
});

app.delete("/students/:id", (req, res) => {
    const oldLength = students.length;
    students = students.filter(s => s.id !== Number(req.params.id));
    if (students.length === oldLength) {
        return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted" });
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));