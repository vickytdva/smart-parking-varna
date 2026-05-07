const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "viki123", // ако имаш парола – сложи я
  database: "smart_parking1"
});

// GET spots
app.get("/spots", (req, res) => {
  db.query("SELECT * FROM parking_spots", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// UPDATE spot
app.post("/update", (req, res) => {
  const { id, occupied } = req.body;

  db.query(
    "UPDATE parking_spots SET occupied=? WHERE id=?",
    [occupied, id],
    (err) => {
      if (err) throw err;
      res.send("Updated");
    }
  );
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});