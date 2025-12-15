const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "notices.json");

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, "[]", "utf8");
}

const readNotices = () =>
  JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

const writeNotices = (data) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

/* ---------- ROUTES ---------- */

// Health check
app.get("/", (req, res) => {
  res.send("Smart Notice Board Backend (File Mode) ✅");
});

// Get all notices
app.get("/notices", (req, res) => {
  res.json(readNotices());
});

// Add new notice
app.post("/notices", (req, res) => {
  const notices = readNotices();
  const newNotice = { id: Date.now(), ...req.body };
  notices.push(newNotice);
  writeNotices(notices);
  res.json({ message: "Notice saved", notice: newNotice });
});

// ✅ DELETE notice (THIS WAS MISSING ON RENDER)
app.delete("/notices/:id", (req, res) => {
  const id = Number(req.params.id);

  const notices = readNotices();
  const updated = notices.filter(n => n.id !== id);

  if (updated.length === notices.length) {
    return res.status(404).json({ message: "Notice not found" });
  }

  writeNotices(updated);
  res.json({ message: "Notice deleted" });
});

/* ---------- START ---------- */

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
