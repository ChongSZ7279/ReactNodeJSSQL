const express = require("express");
const cors = require("cors");
const pool = require("./db");
require("dotenv").config();

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Employee API is running" });
});

app.get("/api/employees", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, position, salary FROM employees ORDER BY id DESC"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/employees", async (req, res) => {
  const { name, email, position, salary } = req.body;
  if (!name || !email || !position || salary === undefined) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO employees (name, email, position, salary) VALUES (?, ?, ?, ?)",
      [name, email, position, salary]
    );
    res.status(201).json({
      id: result.insertId,
      name,
      email,
      position,
      salary,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/employees/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, position, salary } = req.body;
  if (!name || !email || !position || salary === undefined) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const [result] = await pool.query(
      "UPDATE employees SET name = ?, email = ?, position = ?, salary = ? WHERE id = ?",
      [name, email, position, salary, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Employee not found." });
    }

    res.json({ message: "Employee updated." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/employees/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query("DELETE FROM employees WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Employee not found." });
    }
    res.json({ message: "Employee deleted." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
