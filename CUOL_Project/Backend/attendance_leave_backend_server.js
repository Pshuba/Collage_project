const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const PORT = 3000;

// Middleware setup
app.use(cors());
app.use(express.json());

// Database connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // change this if needed
    password: 'Pushpa@135',  // change this if needed
    database: 'school_management'
});

connection.connect(err => {
    if (err) {
        console.error('Database connection failed:', err);
        process.exit(1);
    }
    console.log('Connected to MySQL database');
});

// ---------------- Login API ----------------
app.post('/login', (req, res) => {
    const { username, password, role } = req.body;

    if (!username || !password || !role) {
        return res.status(400).json({ message: "Username, password, and role are required" });
    }

    const query = "SELECT * FROM users WHERE username = ? AND password = ?";
    connection.query(query, [username, password], (err, results) => {
        if (err) {
            console.error('Query error:', err);
            return res.status(500).json({ message: "Server error" });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        const user = results[0];

        if (user.role !== role) {
            return res.status(403).json({ message: "Role does not match for this user" });
        }

        res.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                role: user.role
            }
        });
    });
});

// Placeholder route
app.get('/', (req, res) => {
    res.send('Attendance & Leave Management API is running');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});


// Apply leave API
app.post('/leave/apply', (req, res) => {
    const { userName, leaveDate, reason } = req.body;

    if (!userName || !leaveDate || !reason) {
        return res.status(400).json({ message: "All fields are required" });
    }

    // Find user by username
    const userQuery = "SELECT id FROM users WHERE username = ?";
    connection.query(userQuery, [userName], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Server error" });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        const userId = results[0].id;

        const insertQuery = "INSERT INTO leaves (user_id, leave_date, reason, status) VALUES (?, ?, ?, 'pending')";
        connection.query(insertQuery, [userId, leaveDate, reason], (err2, result2) => {
            if (err2) {
                console.error(err2);
                return res.status(500).json({ message: "Server error" });
            }

            res.json({ message: "Leave applied successfully" });
        });
    });
});
