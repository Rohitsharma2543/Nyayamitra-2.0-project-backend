const express = require("express");
const cors = require("cors");
const data = require("./db.json");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// GET routes
Object.keys(data).forEach((key) => {
  app.get(`/${key}`, (req, res) => {
    res.json(data[key]);
  });
});

// ✅ POST route (FIX FOR SIGNUP)
app.post("/:resource", (req, res) => {
  const resource = req.params.resource;

  if (!data[resource]) {
    return res.status(404).json({ error: "Resource not found" });
  }

  data[resource].push(req.body);

  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));

  res.status(201).json(req.body);
});

// ✅ PUT route (for updates)
app.put("/:resource/:id", (req, res) => {
  const { resource, id } = req.params;

  const itemIndex = data[resource].findIndex((item) => item.id == id);

  if (itemIndex === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  data[resource][itemIndex] = req.body;

  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));

  res.json(req.body);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

