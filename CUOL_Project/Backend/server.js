// server.js
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Pushpa@135",
  database: "school_management"
});

app.post("/login", (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  const query = "SELECT * FROM users WHERE username=? AND password=? AND role=?";
  db.query(query, [username, password, role], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Server error" });
    if (result.length > 0) {
      res.json({ success: true, user: result[0] });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials or role mismatch" });
    }
  });
});

app.listen(3000, () => console.log("Backend running at http://localhost:3000"));
