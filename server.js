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
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Smart Notice Board</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #f4f6f8;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }
        .card {
          background: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          text-align: center;
        }
        h1 {
          color: #2c3e50;
        }
        p {
          color: #555;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>📢 Smart Notice Board</h1>
        <p>Live Backend Service</p>
        <p>Status: <b>Running Successfully ✅</b></p>
      </div>
    </body>
    </html>
  `);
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

app.delete("/notices/:id", (req, res) => {
  const id = Number(req.params.id);

  const notices = readNotices();
  const updatedNotices = notices.filter(n => n.id !== id);

  writeNotices(updatedNotices);
  res.json({ message: "Notice deleted" });
});


app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
