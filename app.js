require("dotenv").config();
const express = require("express");
//const Joi = require("joi");
const app = express();
const helmet = require("helmet");
const morgan = require("morgan");

// accessing the port value from the .env file
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.send(
    `Server is running on port ${PORT} and name is ${process.env.NAME} and env is ${process.env.NODE_ENV} and the password is ${process.env.PASSWORD}`,
  );
  console.log(
    `Server is running on port ${PORT} and name is ${process.env.NAME} and env is ${process.env.NODE_ENV} and the password is ${process.env.PASSWORD}`,
  );
});

//use  middleware
app.use(express.json());
app.use(helmet());
app.use(morgan("tiny"));

// accessing values from the .env file

// const name = process.env.NAME;
// console.log(`Server is running on port ${envPort} and name is ${name}`);

// creating middleware in a separate file and importing it here
//const logger = require("./middlewaere/logger");
//app.use(logger.log);

const students = [
  { id: 1, name: "Alice", age: 20 },
  { id: 2, name: "Bob", age: 22 },
  { id: 3, name: "Charlie", age: 21 },
];

app.get("/api/students", (req, res) => {
  res.send(students);
});

app.get("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).send("Student not found");
  }
  res.json(student);
});

// create a new student
app.post("/api/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age,
  };

  if (!req.body.name || !req.body.age) {
    return res.status(400).send("Student with the given ID is not Found");
  }

  students.push(newStudent);
  res.status(201).send(newStudent);
});

// update a student
app.put("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).send("Student not found");
  }
  if (!req.body.name || !req.body.age) {
    return res.status(400).send("Name and age are required");
  }
  student.name = req.body.name;
  student.age = req.body.age;
  res.json(student);
});

// delete a student
app.delete("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).send("Student not found");
  }

  //deleting section
  const delStudent = students.indexOf(student);
  students.splice(delStudent, 1);
  res.json(student);
  //res.json(delStudent)
});

//environment variable setup

// the two ways to get current environment mood
const getEnv = app.get("env"); // first way to get the env mood, if not set it return development env, because express set the default env to development
const env = process.env.NODE_ENV || "development"; // second way to get the env mood

//testing environment variable
// if (!isProd) {
//   app.use(require("morgan")("dev"));
//   console.log("Development env: Morgan is enable...");
// } else {
//   console.log("Production env:Morgan is disable...");
// }

//server listen setup
//const port = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
