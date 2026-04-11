const express = require("express");
const router = express.Router();
const students = [
  { id: 1, name: "Alice", age: 20 },
  { id: 2, name: "Bob", age: 22 },
  { id: 3, name: "Charlie", age: 21 },
];

router.get("/", (req, res) => {
  res.send(students);
});

router.get("/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).send("Student not found");
  }
  res.json(student);
});

// create a new student
router.post("/", (req, res) => {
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
router.put("/:id", (req, res) => {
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
router.delete("/:id", (req, res) => {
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

module.exports = router;
