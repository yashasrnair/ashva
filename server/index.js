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

// Admin system data storage
let submissions = [];
let activityLogs = [];

// Log activity endpoint
app.post('/log', (req, res) => {
  try {
    const { action, data: logData, timestamp, admin } = req.body;
    const logEntry = { 
      action, 
      data: logData, 
      timestamp: timestamp || Date.now(), 
      admin: admin || 'unknown' 
    };
    activityLogs.push(logEntry);
    console.log('Activity Log:', logEntry);
    res.json({ ok: true });
  } catch (error) {
    console.error('Log error:', error);
    res.status(500).json({ error: 'Failed to log activity' });
  }
});

// Submit results endpoint
app.post('/submit-results', (req, res) => {
  try {
    const submission = {
      id: Date.now(),
      ...req.body,
      status: 'pending'
    };
    submissions.push(submission);
    console.log('New submission:', submission);
    io.emit('new-submission', submission);
    res.json({ ok: true, submissionId: submission.id });
  } catch (error) {
    console.error('Submit results error:', error);
    res.status(500).json({ error: 'Failed to submit results' });
  }
});

// Get pending submissions
app.get('/pending-submissions', (req, res) => {
  try {
    const pending = submissions.filter(s => s.status === 'pending');
    console.log('Pending submissions:', pending.length);
    res.json(pending);
  } catch (error) {
    console.error('Get pending submissions error:', error);
    res.status(500).json({ error: 'Failed to get pending submissions' });
  }
});

// Verify submission endpoint
app.post('/verify-submission', (req, res) => {
  try {
    const { submissionId, approve, verifiedBy } = req.body;
    const submission = submissions.find(s => s.id === submissionId);
    
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    
    if (approve) {
      // Find or create event
      let event = data.events.find(e => e.title === submission.event);
      if (!event) {
        event = { 
          id: Date.now(), 
          title: submission.event, 
          desc: `${submission.event} Results`,
          results: [] 
        };
        data.events.unshift(event);
      }
      
      // Handle subcategories
      if (submission.subCategory && submission.subCategory !== 'main') {
        event.subCategories = event.subCategories || {};
        event.subCategories[submission.subCategory] = {
          title: submission.subCategory,
          results: submission.results.map(r => ({
            player: r.player,
            house: r.house,
            points: r.points,
            t: Date.now()
          }))
        };
      } else {
        // Add to main results
        event.results = submission.results.map(r => ({
          player: r.player,
          house: r.house,
          points: r.points,
          t: Date.now()
        }));
      }
      
      // Update house points
      submission.results.forEach(result => {
        data.houses[result.house] = (data.houses[result.house] || 0) + result.points;
      });
      
      submission.status = 'approved';
      console.log('Submission approved:', submissionId);
    } else {
      submission.status = 'rejected';
      console.log('Submission rejected:', submissionId);
    }
    
    submission.verifiedBy = verifiedBy;
    submission.verifiedAt = Date.now();
    
    save();
    io.emit('update', data);
    io.emit('submission-updated', submission);
    
    res.json({ ok: true });
  } catch (error) {
    console.error('Verify submission error:', error);
    res.status(500).json({ error: 'Failed to verify submission' });
  }
});

// Get activity logs
app.get('/logs', (req, res) => {
  try {
    console.log('Activity logs requested, count:', activityLogs.length);
    res.json(activityLogs);
  } catch (error) {
    console.error('Get logs error:', error);
    res.status(500).json({ error: 'Failed to get logs' });
  }
});

// Get all submissions (for debugging)
app.get('/all-submissions', (req, res) => {
  res.json(submissions);
});

// Reset submissions (for testing)
app.post('/reset-submissions', (req, res) => {
  submissions = [];
  activityLogs = [];
  res.json({ ok: true });
});

// Original routes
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
server.listen(PORT, '0.0.0.0', () => {
  console.log("Ashva server running on 0.0.0.0/", PORT);
  console.log("Available endpoints:");
  console.log("  POST /log - Log activity");
  console.log("  POST /submit-results - Submit results");
  console.log("  GET /pending-submissions - Get pending submissions");
  console.log("  POST /verify-submission - Verify submission");
  console.log("  GET /logs - Get activity logs");
  console.log("  GET /all-submissions - Get all submissions (debug)");
  console.log("  POST /reset-submissions - Reset submissions (testing)");
});