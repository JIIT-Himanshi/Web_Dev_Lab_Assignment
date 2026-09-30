const express = require("express");

const router = express.Router();

let students = [];
let id = 1;

router.post("/", (req, res) => {
  const { name, course, semester, email } = req.body;

  if (!name || !course || !email) {
    return res.status(400).json({
      message: "Name, course and email are required"
    });
  }

  if (semester < 1 || semester > 8) {
    return res.status(400).json({
      message: "Semester must be between 1 and 8"
    });
  }

  const student = {
    id: id++,
    name,
    course,
    semester,
    email
  };

  students.push(student);

  res.status(201).json({
    message: "Student added successfully",
    student
  });
});

router.get("/", (req, res) => {
  res.status(200).json(students);
});

router.get("/:id", (req, res) => {
  const student = students.find(
    (s) => s.id === Number(req.params.id)
  );

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  res.status(200).json(student);
});

router.patch("/:id", (req, res) => {
  const student = students.find(
    (s) => s.id === Number(req.params.id)
  );

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const { name, course, semester, email } = req.body;

  if (semester !== undefined && (semester < 1 || semester > 8)) {
    return res.status(400).json({
      message: "Semester must be between 1 and 8"
    });
  }

  if (name !== undefined) student.name = name;
  if (course !== undefined) student.course = course;
  if (semester !== undefined) student.semester = semester;
  if (email !== undefined) student.email = email;

  res.status(200).json({
    message: "Student updated successfully",
    student
  });
});

router.delete("/:id", (req, res) => {
  const index = students.findIndex(
    (s) => s.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  students.splice(index, 1);

  res.status(200).json({
    message: "Student deleted successfully"
  });
});

module.exports = router;