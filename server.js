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

app.get("/", (req, res) => {
  res.send("Smart Notice Board Backend (File Mode) ✅");
});

app.get("/notices", (req, res) => {
  res.json(readNotices());
});

app.post("/notices", (req, res) => {
  const notices = readNotices();
  notices.push({ id: Date.now(), ...req.body });
  writeNotices(notices);
  res.json({ message: "Notice saved" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
