
const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// Demo secret: use an environment variable in real applications
const JWT_SECRET = process.env.JWT_SECRET || "local-demo-secret-change-me";

const students = [
    { userId: "101", name: "Test Student A" },
    { userId: "102", name: "Test Student B" }
];

// Demo login endpoint
app.post("/login", (req, res) => {
    const { userId } = req.body;

    const student = students.find(s => s.userId === userId);

    if (!student) {
        return res.status(401).json({
            message: "Invalid login"
        });
    }

    const token = jwt.sign(
        { userId: student.userId },
        JWT_SECRET,
        { expiresIn: "15m" }
    );

    res.json({ token });
});

// Verify JWT
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

// Authorization: users can access only their own records
app.get("/api/student/:id", authenticate, (req, res) => {
    if (req.user.userId !== req.params.id) {
        return res.status(403).json({
            message: "Access denied"
        });
    }

    const student = students.find(s => s.userId === req.params.id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

app.listen(3001, "127.0.0.1", () => {
    console.log("JWT Secure API running at http://127.0.0.1:3001");
});