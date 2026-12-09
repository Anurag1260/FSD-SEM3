// Experiment 6: Express routes serve HTML files using fs module
// This program creates the HTML files automatically if they don't exist.
// Setup: npm install express
const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

const pages = {
    "home.html": "<!DOCTYPE html><html><head><title>Home</title></head><body><h1>Welcome to Home Page</h1></body></html>",
    "about.html": "<!DOCTYPE html><html><head><title>About</title></head><body><h1>About Us</h1><p>This is the About Page.</p></body></html>",
    "contact.html": "<!DOCTYPE html><html><head><title>Contact</title></head><body><h1>Contact Us</h1><p>Email: student@example.com</p></body></html>"
};

for (const [file, html] of Object.entries(pages)) {
    if (!fs.existsSync(path.join(__dirname, file))) {
        fs.writeFileSync(path.join(__dirname, file), html, "utf8");
    }
}

function servePage(fileName, res) {
    fs.readFile(path.join(__dirname, fileName), "utf8", (err, data) => {
        if (err) return res.status(500).send("Error loading page");
        res.type("html").send(data);
    });
}

app.get("/", (req, res) => servePage("home.html", res));
app.get("/about", (req, res) => servePage("about.html", res));
app.get("/contact", (req, res) => servePage("contact.html", res));

app.listen(3000, () => console.log("Server running at http://localhost:3000"));