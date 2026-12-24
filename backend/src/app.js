const express = require("express");
const pool = require("./db");
const { validateStudent } = require("./validation");

const app = express();

app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "UP",
        application: "Student Management API"
    });
});

// Get all students
app.get("/api/students", async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Database error" });
    }
});

// Add student
app.post("/api/students", async (req, res) => {
    try {
        const { name, email, course } = req.body;

        if (!validateStudent(name, email, course)) {
            return res.status(400).json({
                message: "Please provide valid student details"
            });
        }

        const [result] = await pool.execute(
            "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
            [name.trim(), email.trim(), course.trim()]
        );

        res.status(201).json({
            id: result.insertId,
            name: name.trim(),
            email: email.trim(),
            course: course.trim()
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        console.error(error);
        res.status(500).json({ message: "Unable to add student" });
    }
});

// Delete student
app.delete("/api/students/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const [result] = await pool.execute(
            "DELETE FROM students WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Unable to delete student" });
    }
});

module.exports = app;
