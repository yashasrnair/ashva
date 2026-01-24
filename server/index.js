const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "data.json");
const LOGS_FILE = path.join(__dirname, "logs.json");

// Load data
let data = {
  houses: { red: 0, blue: 0, green: 0, yellow: 0 },
  events: [],
  eventStatus: "LIVE",
};

if (fs.existsSync(DATA_FILE)) {
  try {
    data = JSON.parse(fs.readFileSync(DATA_FILE));
    if (!data.eventStatus) data.eventStatus = "LIVE";
  } catch (e) {
    console.warn("corrupt data.json, resetting");
  }
}

// Load logs
let activityLogs = [];
if (fs.existsSync(LOGS_FILE)) {
  try {
    activityLogs = JSON.parse(fs.readFileSync(LOGS_FILE));
  } catch (e) {
    console.warn("corrupt logs.json, starting fresh");
  }
}

function saveData() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function saveLogs() {
  fs.writeFileSync(LOGS_FILE, JSON.stringify(activityLogs, null, 2));
}

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Admin system data storage
let submissions = [];

// Log activity function
function logActivity(action, data, admin) {
  const logEntry = {
    action,
    data,
    timestamp: Date.now(),
    admin: admin || "unknown",
  };
  activityLogs.push(logEntry);
  saveLogs();
  console.log("Activity Log:", logEntry);
  return logEntry;
}

// Function to check if event is completed (has results)
function isEventCompleted(eventTitle) {
  const event = data.events.find((e) => e.title === eventTitle);
  if (!event) return false;

  // Check if event has results
  if (event.results && event.results.length > 0) return true;

  // Check if event has subcategories with results
  if (event.subCategories) {
    for (const subCat of Object.values(event.subCategories)) {
      if (subCat.results && subCat.results.length > 0) {
        return true;
      }
    }
  }

  return false;
}

// Log activity endpoint
app.post("/log", (req, res) => {
  try {
    const { action, data: logData, timestamp, admin } = req.body;
    logActivity(action, logData, admin);
    res.json({ ok: true });
  } catch (error) {
    console.error("Log error:", error);
    res.status(500).json({ error: "Failed to log activity" });
  }
});

// Submit results endpoint
app.post("/submit-results", (req, res) => {
  try {
    const submission = {
      id: Date.now(),
      ...req.body,
      status: "pending",
    };
    submissions.push(submission);
    console.log("New submission:", submission);

    // Log the submission
    logActivity(
      "RESULTS_SUBMITTED",
      {
        event: submission.event,
        subCategory: submission.subCategory,
        submittedBy: submission.submittedBy,
        submissionId: submission.id,
      },
      submission.submittedBy,
    );

    io.emit("new-submission", submission);
    res.json({ ok: true, submissionId: submission.id });
  } catch (error) {
    console.error("Submit results error:", error);
    res.status(500).json({ error: "Failed to submit results" });
  }
});

// Get pending submissions
app.get("/pending-submissions", (req, res) => {
  try {
    const pending = submissions.filter((s) => s.status === "pending");
    res.json(pending);
  } catch (error) {
    console.error("Get pending submissions error:", error);
    res.status(500).json({ error: "Failed to get pending submissions" });
  }
});

// Verify submission endpoint
app.post("/verify-submission", (req, res) => {
  try {
    const { submissionId, approve, verifiedBy } = req.body;
    const submission = submissions.find((s) => s.id === submissionId);

    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }

    if (approve) {
      // Check if event already has results (is completed)
      if (isEventCompleted(submission.event)) {
        submission.status = "rejected";
        logActivity(
          "SUBMISSION_REJECTED_DUPLICATE",
          {
            submissionId,
            event: submission.event,
            reason: "Event already completed",
            verifiedBy,
          },
          verifiedBy,
        );

        return res.json({
          ok: true,
          message: "Submission rejected - Event already has results",
        });
      }

      // Find or create event
      let event = data.events.find((e) => e.title === submission.event);
      if (!event) {
        event = {
          id: Date.now(),
          title: submission.event,
          desc: `${submission.event} Results`,
          results: [],
        };
        data.events.unshift(event);
      }

      // Handle subcategories
      if (submission.subCategory && submission.subCategory !== "main") {
        event.subCategories = event.subCategories || {};
        event.subCategories[submission.subCategory] = {
          title: submission.subCategory,
          results: submission.results.map((r) => ({
            player: r.player,
            house: r.house,
            points: r.points,
            t: Date.now(),
          })),
        };
      } else {
        // Add to main results
        event.results = submission.results.map((r) => ({
          player: r.player,
          house: r.house,
          points: r.points,
          t: Date.now(),
        }));
      }

      // Update house points
      submission.results.forEach((result) => {
        data.houses[result.house] =
          (data.houses[result.house] || 0) + result.points;
      });

      submission.status = "approved";
      logActivity(
        "SUBMISSION_APPROVED",
        {
          submissionId,
          event: submission.event,
          verifiedBy,
        },
        verifiedBy,
      );
    } else {
      submission.status = "rejected";
      logActivity(
        "SUBMISSION_REJECTED",
        {
          submissionId,
          event: submission.event,
          verifiedBy,
        },
        verifiedBy,
      );
    }

    submission.verifiedBy = verifiedBy;
    submission.verifiedAt = Date.now();

    saveData();
    io.emit("update", data);
    io.emit("submission-updated", submission);

    res.json({ ok: true });
  } catch (error) {
    console.error("Verify submission error:", error);
    res.status(500).json({ error: "Failed to verify submission" });
  }
});

// Get activity logs
app.get("/logs", (req, res) => {
  try {
    res.json(activityLogs);
  } catch (error) {
    console.error("Get logs error:", error);
    res.status(500).json({ error: "Failed to get logs" });
  }
});

// Get event status
app.get("/event-status", (req, res) => {
  res.json({ status: data.eventStatus || "LIVE" });
});

// Get completed events
app.get("/completed-events", (req, res) => {
  try {
    const completedEvents = data.events
      .filter((event) => isEventCompleted(event.title))
      .map((event) => event.title);

    res.json({ completed: completedEvents });
  } catch (error) {
    console.error("Get completed events error:", error);
    res.status(500).json({ error: "Failed to get completed events" });
  }
});

// Update event status (super admin only)
app.post("/update-event-status", (req, res) => {
  try {
    const { status, admin } = req.body;
    if (!["LIVE", "PAUSED", "ENDED"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    data.eventStatus = status;
    saveData();

    logActivity("EVENT_STATUS_UPDATE", { status }, admin);

    io.emit("update", data);
    io.emit("status-update", { status, updatedBy: admin });

    res.json({ ok: true });
  } catch (error) {
    console.error("Update status error:", error);
    res.status(500).json({ error: "Failed to update status" });
  }
});

// Get all submissions (for debugging)
app.get("/all-submissions", (req, res) => {
  res.json(submissions);
});

// Reset submissions (for testing)
app.post("/reset-submissions", (req, res) => {
  submissions = [];
  res.json({ ok: true });
});

// Clear logs (for testing)
app.post("/clear-logs", (req, res) => {
  activityLogs = [];
  saveLogs();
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
  saveData();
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
  saveData();
  io.emit("update", data);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, "0.0.0.0", () => {
  console.log("Ashva server running on 0.0.0.0/", PORT);
  console.log("Data file:", DATA_FILE);
  console.log("Logs file:", LOGS_FILE);
});
