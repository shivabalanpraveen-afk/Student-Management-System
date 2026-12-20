
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.log("MySQL connection failed:", err.message);
  } else {
    console.log("MySQL Connected Successfully!");
  }
});

// Home route
app.get("/", (req, res) => {
  res.send("Student Management API is running");
});

// Get all students
app.get("/api/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(results.map(student => ({
      ...student,
      status: "Active"
    })));
  });
});

app.get("/api/stats", (req, res) => {
  const sql = `
    SELECT
      COUNT(*) AS totalStudents,
      COUNT(*) AS activeStudents,
      COUNT(DISTINCT course) AS totalCourses
    FROM students
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      totalStudents: results[0].totalStudents,
      activeStudents: results[0].activeStudents,
      totalCourses: results[0].totalCourses,
      graduates: 0
    });
  });
});


// Add student
app.post("/api/students", (req, res) => {
  const { name, email, phone, course } = req.body;

  const sql = `
    INSERT INTO students (name, email, phone, course)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, email, phone || "", course], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      message: "Student added successfully",
      id: result.insertId
    });
  });
});

// Update student
app.put("/api/students/:id", (req, res) => {
  const { name, email, phone, course } = req.body;

  const sql = `
    UPDATE students
    SET name = ?, email = ?, phone = ?, course = ?
    WHERE id = ?
  `;

  db.query(sql, [name, email, phone || "", course, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student updated successfully" });
  });
});

// Delete student
app.delete("/api/students/:id", (req, res) => {
  db.query(
    "DELETE FROM students WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Student not found" });
      }

      res.json({ message: "Student deleted successfully" });
    }
  );
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
