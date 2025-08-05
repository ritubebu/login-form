const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./database");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // serve HTML/CSS

// Handle form submission
app.post("/register", (req, res) => {
  const { name, surname, email } = req.body;

  if (!name || !surname || !email) {
    return res.status(400).json({ error: "All fields are required" });
  }

  db.run(
    `INSERT INTO users (name, surname, email) VALUES (?, ?, ?)`,
    [name, surname, email],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ success: true, id: this.lastID });
    }
  );
});

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
