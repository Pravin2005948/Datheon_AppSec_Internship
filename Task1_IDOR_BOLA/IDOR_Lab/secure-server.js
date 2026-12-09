
const express = require("express");

const app = express();
const PORT = 3003;

// Fake student records
const students = {
    101: { userId: 101, name: "Test Student A", course: "CSE" },
    102: { userId: 102, name: "Test Student B", course: "IT" },
    103: { userId: 103, name: "Test Student C", course: "ECE" }
};

// Demo authentication middleware.
// In this lab, the user ID is supplied through a request header.
// A real application must verify a trusted session or signed token.
function authenticate(req, res, next) {
    const userId = Number(req.headers["x-demo-user"]);

    if (!Number.isInteger(userId) || !students[userId]) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    req.user = { userId };
    next();
}

// Secure endpoint with an ownership check
app.get("/api/student/:id", authenticate, (req, res) => {
    const requestedId = Number(req.params.id);

    if (requestedId !== req.user.userId) {
        return res.status(403).json({
            message: "Access denied"
        });
    }

    res.json(students[req.user.userId]);
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Secure IDOR Lab running at http://127.0.0.1:${PORT}`);
});
