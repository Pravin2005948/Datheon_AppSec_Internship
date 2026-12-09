
const express = require("express");

const app = express();
const PORT = 3002;

// Fake student records for local security testing only
const students = {
    101: { userId: 101, name: "Test Student A", course: "CSE" },
    102: { userId: 102, name: "Test Student B", course: "IT" },
    103: { userId: 103, name: "Test Student C", course: "ECE" }
};

app.get("/", (req, res) => {
    res.send("Local IDOR Practice Lab is running");
});

// Intentionally vulnerable endpoint for learning IDOR
app.get("/api/student/:id", (req, res) => {
    const studentId = req.params.id;

    const student = students[studentId];

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    // Vulnerability: No authentication or ownership check
    res.json(student);
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`IDOR Practice Lab running at http://127.0.0.1:${PORT}`);
});
