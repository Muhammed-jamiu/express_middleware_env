const express = require("express");
const app = express();
const PORT = 3000;

// Fake student data
const students = [
  { id: 1, name: "Muhammed Jamiu" },
  { id: 2, name: "Aka'aba Musa" },
  { id: 3, name: "Hashidu " },
  { id: 4, name: "Usman" },
  { id: 5, name: "Abdulrahim" },
];

// --------------------------
// Middleware: Authentication
// --------------------------
const logAuth = (req, res, next) => {
  // Example: we expect a token in headers
  const token = req.headers["authorization"];

  // If no token, deny access
  if (!token) {
    return res.status(401).send("User not authorized. No token provided.");
  }

  // For simplicity, let's assume valid token is "12345"
  if (token !== "12345") {
    return res.status(403).send("Access denied. Invalid token.");
  }

  // If token is correct, allow access
  // You can attach user info here for route handler if needed

  const { name, role } = (req.user = {
    name: "Authorized User",
    role: "admin",
  });
  // Access the user info attached in middleware

  res.send(`Hello ${name}, you are logged in as ${role}`);

  next(); // move to route handler
};

// --------------------------
// Route: Protected Students
// --------------------------
app.get("/api/students", logAuth, (req, res) => {
  // Only authorized users reach this point
  res.send(students);
});

// --------------------------
// Start Server
// --------------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
