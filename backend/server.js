const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Joebeni@19",
  database: "dams_db"
});

db.connect((err) => {
  if (err) {
    console.log("MySQL Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server Working");
});

// ADD ASSET API
app.post("/assets", (req, res) => {
  const { name, type, uploaded_by } = req.body;

  const sql = "INSERT INTO assets (name, type, uploaded_by) VALUES (?, ?, ?)";

  db.query(sql, [name, type, uploaded_by], (err, result) => {
    if (err) {
      console.log(err);
      return res.json({ error: err.message });
    }

    res.json({
      message: "Asset added successfully",
      id: result.insertId
    });
  });
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on 5000");
});