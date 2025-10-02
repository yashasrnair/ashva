const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "data.json");
let data = { houses: { red: 0, blue: 0, green: 0, yellow: 0 }, events: [] };
if (fs.existsSync(DATA_FILE)) {
  try {
    data = JSON.parse(fs.readFileSync(DATA_FILE));
  } catch (e) {
    console.warn("corrupt data.json, resetting");
  }
}

function save() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("socket connected", socket.id);
  socket.emit("update", data);
});

app.get("/state", (req, res) => {
  res.json(data);
});

app.post("/event", (req, res) => {
  const { title = "Untitled", desc = "" } = req.body;
  const ev = { id: Date.now(), title, desc, results: [] };
  data.events.unshift(ev);
  save();
  io.emit("update", data);
  res.json(ev);
});

app.post("/award", (req, res) => {
  const { eventId, player, house, points } = req.body;
  const ev = data.events.find((e) => e.id === Number(eventId));
  const pts = Number(points) || 0;
  if (ev) {
    ev.results ||= [];
    ev.results.unshift({ player, house, points: pts, t: Date.now() });
  }
  data.houses[house] = (data.houses[house] || 0) + pts;
  save();
  io.emit("update", data);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT,'0.0.0.0' ,() => console.log("Ashva server running on 0.0.0.0/", PORT));
