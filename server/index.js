const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
require("dotenv").config();

// --- CONFIGURATION ---
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

// Load admin credentials
let SUPER_ADMINS = {};
try {
  if (process.env.SUPER_ADMINS) {
    SUPER_ADMINS = JSON.parse(process.env.SUPER_ADMINS);
  }
} catch (e) {
  console.warn("Invalid SUPER_ADMINS env format");
}

const VENUE_ADMIN_USERNAME = process.env.VENUE_ADMIN_USERNAME || "venuead";
const VENUE_ADMIN_PASSWORD = process.env.VENUE_ADMIN_PASSWORD || "venue@yug26";

// --- SERVER SETUP ---
const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
const fs = require('fs')
const path = require('path')
const { google } = require('googleapis')

// Drive client (service-account) and cache setup
let driveClient = null
function initDriveClient() {
  if (driveClient) return driveClient

  // Try to load service account key from env variable or file path
  let keyObj = null
  const keyEnv = process.env.GOOGLE_SERVICE_ACCOUNT_KEY || process.env.SERVICE_ACCOUNT_KEY
  const keyFile = process.env.GOOGLE_SERVICE_ACCOUNT_FILE || process.env.SERVICE_ACCOUNT_FILE

  if (keyEnv) {
    try {
      // keyEnv may be base64-encoded or raw JSON
      try {
        keyObj = JSON.parse(keyEnv)
      } catch (e) {
        // try base64
        const decoded = Buffer.from(keyEnv, 'base64').toString('utf8')
        keyObj = JSON.parse(decoded)
      }
    } catch (e) {
      console.error('Failed to parse GOOGLE_SERVICE_ACCOUNT_KEY:', e.message)
    }
  } else if (keyFile) {
    try {
      const raw = fs.readFileSync(keyFile, 'utf8')
      keyObj = JSON.parse(raw)
    } catch (e) {
      console.error('Failed to read service account file:', e.message)
    }
  }

  if (!keyObj || !keyObj.client_email || !keyObj.private_key) {
    // Do not throw here; endpoints will return helpful error
    console.warn('Service account not configured (GOOGLE_SERVICE_ACCOUNT_KEY or GOOGLE_SERVICE_ACCOUNT_FILE)')
    return null
  }

  const jwt = new google.auth.JWT({
    email: keyObj.client_email,
    key: keyObj.private_key,
    scopes: ['https://www.googleapis.com/auth/drive.readonly'],
  })
  driveClient = google.drive({ version: 'v3', auth: jwt })

  return driveClient
}

const CACHE_DIR = path.join(__dirname, '..', 'cache', 'drive')
try { fs.mkdirSync(CACHE_DIR, { recursive: true }) } catch (e) {}

// --- SYSTEM HEALTH ENDPOINTS (NEW) ---

// 1. Root Endpoint: Simple "I am alive" check
app.get("/", (req, res) => {
  res.send("Ashva Backend is Live & Running!");
});

// 2. Health Endpoint: Checks Database Connection
app.get("/health", (req, res) => {
  // mongoose.connection.readyState: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  const dbState = mongoose.connection.readyState;
  
  if (dbState === 1) {
    res.status(200).json({ 
      status: "OK", 
      database: "Connected", 
      timestamp: Date.now() 
    });
  } else {
    res.status(500).json({ 
      status: "ERROR", 
      database: "Disconnected", 
      readyState: dbState 
    });
  }
});

// --- SCHEMAS ---
const GameStateSchema = new mongoose.Schema({
  identifier: { type: String, default: "global", unique: true },
  houses: {
    red: { type: Number, default: 0 },
    blue: { type: Number, default: 0 },
    green: { type: Number, default: 0 },
    yellow: { type: Number, default: 0 },
  },
  eventStatus: { type: String, default: "LIVE" },
});

const EventSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    title: String,
    desc: String,
    results: { type: Array, default: [] },
    subCategories: { type: Object, default: {} },
  },
  { minimize: false },
);

const SubmissionSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  event: String,
  subCategory: String,
  submittedBy: String,
  submissionId: Number,
  results: Array,
  status: { type: String, default: "pending" },
  verifiedBy: String,
  verifiedAt: Number,
});

const LogSchema = new mongoose.Schema({
  action: String,
  data: Object,
  timestamp: Number,
  admin: String,
});

const GameState = mongoose.model("GameState", GameStateSchema);
const Event = mongoose.model("Event", EventSchema);
const Submission = mongoose.model("Submission", SubmissionSchema);
const Log = mongoose.model("Log", LogSchema);

// --- HELPER FUNCTIONS ---
async function getOrInitGameState() {
  let state = await GameState.findOne({ identifier: "global" });
  if (!state) {
    state = new GameState({ identifier: "global" });
    await state.save();
  }
  return state;
}

async function getFullData() {
  const state = await getOrInitGameState();
  const events = await Event.find({}).sort({ id: -1 });
  return {
    houses: state.houses,
    eventStatus: state.eventStatus,
    events: events.map((e) => ({
      id: e.id,
      title: e.title,
      desc: e.desc,
      results: e.results || [],
      subCategories: e.subCategories || {},
    })),
  };
}

async function logActivity(action, data, admin) {
  try {
    const logEntry = new Log({
      action,
      data,
      timestamp: Date.now(),
      admin: admin || "unknown",
    });
    await logEntry.save();
    console.log("Activity Log:", action);
    return logEntry;
  } catch (err) {
    console.error("Logging failed:", err);
  }
}

function checkEventCompleted(event) {
  if (!event) return false;
  if (event.results && event.results.length > 0) return true;
  if (event.subCategories) {
    for (const subCat of Object.values(event.subCategories)) {
      if (subCat.results && subCat.results.length > 0) return true;
    }
  }
  return false;
}

// --- API ROUTES ---
app.get("/state", async (req, res) => {
  try {
    const data = await getFullData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "DB Error" });
  }
});

// --- Google Drive helper endpoints (server-side proxy) ---
// Requires GOOGLE_API_KEY in server .env. These endpoints avoid exposing the API key to clients
// and can help work around CORS / rate limits by routing requests through the server.
app.get('/api/drive/listFolder', async (req, res) => {
  try {
    const folderId = req.query.folderId;
    if (!folderId) return res.status(400).json({ error: 'folderId is required' });

    const drive = initDriveClient()
    if (!drive) return res.status(500).json({ error: 'Service account not configured on server' })

    const items = []
    let pageToken = null
    do {
      const q = `'${folderId}' in parents and trashed=false`
      const resp = await drive.files.list({
        q,
        fields: 'nextPageToken, files(id,name,mimeType,thumbnailLink,webViewLink)',
        pageToken,
        pageSize: 1000,
      })
      const data = resp && resp.data ? resp.data : {}
      if (Array.isArray(data.files)) items.push(...data.files)
      pageToken = data.nextPageToken
    } while (pageToken)

    res.json({ files: items })
  } catch (err) {
    console.error('Drive list error', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/drive/media', async (req, res) => {
  try {
    const id = req.query.id;
    const download = req.query.download === '1' || req.query.download === 'true';
    if (!id) return res.status(400).json({ error: 'id is required' });

    const drive = initDriveClient()
    if (!drive) return res.status(500).json({ error: 'Service account not configured on server' })

    // get metadata
    const metaResp = await drive.files.get({ fileId: id, fields: 'name,mimeType' })
    const meta = metaResp && metaResp.data ? metaResp.data : {}
    let filename = meta.name || id
    const mime = meta.mimeType || ''
    if (!/\.[a-zA-Z0-9]{1,6}$/.test(filename) && mime) {
      const map = {
        'image/jpeg': '.jpg',
        'image/png': '.png',
        'image/webp': '.webp',
        'image/gif': '.gif',
        'video/mp4': '.mp4',
        'video/webm': '.webm',
        'video/quicktime': '.mov'
      };
      const ext = map[mime] || '';
      filename = filename + ext;
    }

    const ext = path.extname(filename) || ''
    const cachePath = path.join(CACHE_DIR, `${id}${ext}`)

    // Serve from cache if available
    if (fs.existsSync(cachePath)) {
      const stat = fs.statSync(cachePath)
      res.setHeader('Content-Type', mime || 'application/octet-stream')
      if (download) res.setHeader('Content-Disposition', `attachment; filename="${filename.replace(/"/g,'')}"`)
      res.setHeader('Content-Length', stat.size)
      res.setHeader('Cache-Control', 'public, max-age=3600')
      const rs = fs.createReadStream(cachePath)
      return rs.pipe(res)
    }

    // Stream from Drive and write to cache simultaneously
    const driveResp = await drive.files.get({ fileId: id, alt: 'media' }, { responseType: 'stream' })
    const stream = driveResp && driveResp.data ? driveResp.data : null
    if (!stream) return res.status(500).json({ error: 'Empty stream from Drive' })

    res.setHeader('Content-Type', mime || 'application/octet-stream')
    if (download) res.setHeader('Content-Disposition', `attachment; filename="${filename.replace(/"/g,'')}"`)
    res.setHeader('Cache-Control', 'public, max-age=3600')

    const tmpPath = cachePath + '.tmp'
    const ws = fs.createWriteStream(tmpPath)
    stream.on('error', (err) => {
      console.error('Drive stream error', err)
      try { ws.close() } catch (e) {}
      try { fs.unlinkSync(tmpPath) } catch (e) {}
    })

    stream.pipe(ws)
    stream.pipe(res)

    ws.on('finish', () => {
      try { fs.renameSync(tmpPath, cachePath) } catch (e) { console.warn('Cache write rename failed', e.message) }
    })

  } catch (err) {
    console.error('Drive media error', err);
    // If Google denies with HTML page, forward status 403
    if (err && err.code === 403) return res.status(403).send('Forbidden')
    res.status(500).json({ error: err.message });
  }
});

app.post("/admin-login", async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password)
      return res.status(400).json({ error: "Missing credentials" });

    if (SUPER_ADMINS[username] && SUPER_ADMINS[username] === password) {
      await logActivity("SUPER_ADMIN_LOGIN", { username }, username);
      return res.json({ ok: true, role: "super", username });
    }

    if (
      username === VENUE_ADMIN_USERNAME &&
      password === VENUE_ADMIN_PASSWORD
    ) {
      await logActivity("VENUE_ADMIN_LOGIN", { username }, username);
      return res.json({ ok: true, role: "venue", username });
    }

    return res.status(401).json({ ok: false, error: "Invalid credentials" });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ error: "Failed to authenticate" });
  }
});

app.post("/log", async (req, res) => {
  try {
    const { action, data: logData, admin } = req.body;
    await logActivity(action, logData, admin);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to log activity" });
  }
});

app.post("/submit-results", async (req, res) => {
  try {
    // Basic server-side validation to prevent malformed submissions
    const payload = req.body || {};
    const results = Array.isArray(payload.results) ? payload.results : [];
    const allowedHouses = ["red", "blue", "green", "yellow"];

    if (results.length !== 4) {
      return res.status(400).json({ error: "Submission must contain exactly 4 results" });
    }

    // Validate each result
    for (const r of results) {
      if (!r || typeof r.player !== 'string' || !r.player.trim()) {
        return res.status(400).json({ error: "Each result must include a player name" });
      }
      if (!allowedHouses.includes(r.house)) {
        return res.status(400).json({ error: "Invalid house specified in results" });
      }
      if (!Number.isFinite(Number(r.points))) {
        return res.status(400).json({ error: "Points must be a number (0 allowed)" });
      }
    }

    // NOTE: Removed requirement that a submission must include all four houses.
    // Venue admins can submit any valid set of results (server will still validate individual result fields above).

    // Ensure points are in non-increasing order: first >= second >= third >= fourth
    const numericPoints = results.map((r) => Number(r.points));
    for (let i = 0; i < numericPoints.length - 1; i++) {
      if (numericPoints[i] < numericPoints[i + 1]) {
        await logActivity(
          "SUBMISSION_INVALID_ORDER",
          { submittedBy: payload.submittedBy, results },
          payload.submittedBy,
        );
        return res.status(400).json({
          error:
            "Points must be non-increasing: first >= second >= third >= fourth",
        });
      }
    }

    const submissionId = Date.now();
    const submission = new Submission({
      id: submissionId,
      ...payload,
      status: "pending",
    });

    await submission.save();
    console.log("New submission:", submissionId);

    await logActivity(
      "RESULTS_SUBMITTED",
      {
        event: submission.event,
        subCategory: submission.subCategory,
        submittedBy: submission.submittedBy,
        submissionId: submission.id,
        results: submission.results,
      },
      submission.submittedBy,
    );

    io.emit("new-submission", submission.toObject());
    res.json({ ok: true, submissionId: submission.id });
  } catch (error) {
    console.error("Submit results error:", error);
    res.status(500).json({ error: "Failed to submit results" });
  }
});

app.get("/pending-submissions", async (req, res) => {
  try {
    const pending = await Submission.find({ status: "pending" });
    res.json(pending);
  } catch (error) {
    res.status(500).json({ error: "Failed to get pending submissions" });
  }
});

// Edit event results (superadmin usage). This updates event's main results or a subCategory's results
app.post("/edit-results", async (req, res) => {
  try {
    const { eventTitle, subCategory, results: newResults = [], admin } = req.body || {};

    if (!eventTitle) return res.status(400).json({ error: "Missing eventTitle" });
    if (!Array.isArray(newResults) || newResults.length !== 4) {
      return res.status(400).json({ error: "Results must be an array of 4 items" });
    }

    const allowedHouses = ["red", "blue", "green", "yellow"];
    // Validate each result
    for (const r of newResults) {
      if (!r || typeof r.player !== 'string' || !r.player.trim()) {
        return res.status(400).json({ error: "Each result must include a player name" });
      }
      if (!allowedHouses.includes(r.house)) {
        return res.status(400).json({ error: "Invalid house specified in results" });
      }
      if (!Number.isFinite(Number(r.points))) {
        return res.status(400).json({ error: "Points must be a number (0 allowed)" });
      }
    }

    const event = await Event.findOne({ title: eventTitle });
    if (!event) return res.status(404).json({ error: "Event not found" });

    // Determine previous results array (main or subcategory)
    let previousResults = [];
    if (subCategory && event.subCategories && event.subCategories[subCategory]) {
      previousResults = event.subCategories[subCategory].results || [];
    } else {
      previousResults = event.results || [];
    }

    const state = await getOrInitGameState();

    // Deduct previous points
    previousResults.forEach((r) => {
      const pts = Number(r.points) || 0;
      if (r && r.house && state.houses[r.house] !== undefined) {
        state.houses[r.house] = Math.max(0, state.houses[r.house] - pts);
      }
    });

    // Prepare formatted new results and add points
    const formatted = newResults.map((r) => ({
      player: r.player,
      house: r.house,
      points: Number(r.points) || 0,
      t: Date.now(),
    }));

    formatted.forEach((r) => {
      if (r.house && state.houses[r.house] !== undefined) {
        state.houses[r.house] += r.points;
      }
    });

    // Save updated results back to the event (do NOT change `id` so ordering remains)
    if (subCategory) {
      event.subCategories = event.subCategories || {};
      event.subCategories[subCategory] = event.subCategories[subCategory] || {};
      event.subCategories[subCategory].results = formatted;
    } else {
      event.results = formatted;
    }

    await state.save();
    await event.save();

    await logActivity(
      "EVENT_RESULTS_EDITED",
      { eventTitle, subCategory: subCategory || 'main', editedBy: admin, results: formatted },
      admin,
    );

    const fullData = await getFullData();
    io.emit("update", fullData);
    io.emit("results-edited", { eventTitle, subCategory: subCategory || 'main' });

    res.json({ ok: true });
  } catch (error) {
    console.error("Edit results error:", error);
    res.status(500).json({ error: "Failed to edit results" });
  }
});

app.post("/verify-submission", async (req, res) => {
  try {
    const { submissionId, approve, verifiedBy } = req.body;
    const submission = await Submission.findOne({ id: submissionId });

    if (!submission)
      return res.status(404).json({ error: "Submission not found" });

    if (approve) {
      const existingEvent = await Event.findOne({ title: submission.event });
      if (existingEvent && checkEventCompleted(existingEvent)) {
        submission.status = "rejected";
        await submission.save();
        await logActivity(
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

      let event = await Event.findOne({ title: submission.event });
      if (!event) {
        event = new Event({
          id: Date.now(),
          title: submission.event,
          desc: `${submission.event} Results`,
          results: [],
          subCategories: {},
        });
      }

      const formattedResults = submission.results.map((r) => ({
        player: r.player,
        house: r.house,
        points: Number.isFinite(Number(r.points)) ? Number(r.points) : 0,
        t: Date.now(),
      }));

      if (submission.subCategory && submission.subCategory !== "main") {
        if (!event.subCategories) event.subCategories = {};
        event.subCategories[submission.subCategory] = {
          title: submission.subCategory,
          results: formattedResults,
        };
        event.markModified("subCategories");
      } else {
        event.results = formattedResults;
      }

      await event.save();

      const state = await getOrInitGameState();
      submission.results.forEach((result) => {
        if (state.houses[result.house] !== undefined) {
          const pts = Number.isFinite(Number(result.points)) ? Number(result.points) : 0;
          state.houses[result.house] += pts;
        }
      });
      await state.save();

      submission.status = "approved";
      await logActivity(
        "SUBMISSION_APPROVED",
        {
          submissionId,
          event: submission.event,
          verifiedBy,
          results: submission.results,
        },
        verifiedBy,
      );
    } else {
      submission.status = "rejected";
      await logActivity(
        "SUBMISSION_REJECTED",
        {
          submissionId,
          event: submission.event,
          verifiedBy,
          reason: "Rejected by super admin",
        },
        verifiedBy,
      );
    }

    submission.verifiedBy = verifiedBy;
    submission.verifiedAt = Date.now();
    await submission.save();

    const fullData = await getFullData();
    io.emit("update", fullData);
    io.emit("submission-updated", submission);

    res.json({ ok: true });
  } catch (error) {
    console.error("Verify submission error:", error);
    res.status(500).json({ error: "Failed to verify submission" });
  }
});

app.post("/delete-event", async (req, res) => {
  try {
    const { eventTitle, admin } = req.body;
    const event = await Event.findOne({ title: eventTitle });

    if (!event) return res.status(404).json({ error: "Event not found" });

    const state = await getOrInitGameState();
    let totalPointsRemoved = 0;

    const deductPoints = (results) => {
      if (!results) return;
      results.forEach((r) => {
        const pts = r.points || 0;
        if (state.houses[r.house] !== undefined) {
          state.houses[r.house] = Math.max(0, state.houses[r.house] - pts);
          totalPointsRemoved += pts;
        }
      });
    };

    deductPoints(event.results);
    if (event.subCategories) {
      Object.values(event.subCategories).forEach((sub) =>
        deductPoints(sub.results),
      );
    }

    await state.save();
    await Event.deleteOne({ title: eventTitle });
    await Submission.deleteMany({ event: eventTitle, status: "pending" });

    await logActivity(
      "EVENT_DELETED",
      { event: eventTitle, admin, totalPointsRemoved },
      admin,
    );

    const fullData = await getFullData();
    io.emit("update", fullData);

    res.json({ ok: true });
  } catch (error) {
    console.error("Delete event error:", error);
    res.status(500).json({ error: "Failed to delete event" });
  }
});

// --- FETCH LOGS ENDPOINT ---
// This is correct: 'timestamp: -1' means Descending (Latest -> Oldest)
app.get("/logs", async (req, res) => {
  try {
    const logs = await Log.find().sort({ timestamp: -1 }).limit(100);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: "Failed to get logs" });
  }
});

app.get("/event-status", async (req, res) => {
  const state = await getOrInitGameState();
  res.json({ status: state.eventStatus || "LIVE" });
});

app.post("/update-event-status", async (req, res) => {
  try {
    const { status, admin } = req.body;
    if (!["LIVE", "PAUSED", "ENDED"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const state = await getOrInitGameState();
    const previousStatus = state.eventStatus;
    state.eventStatus = status;
    await state.save();

    await logActivity(
      "EVENT_STATUS_UPDATE",
      { previousStatus, newStatus: status, changedBy: admin },
      admin,
    );

    const fullData = await getFullData();
    io.emit("update", fullData);
    io.emit("status-update", { status, updatedBy: admin });

    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to update status" });
  }
});

app.get("/completed-events", async (req, res) => {
  try {
    const events = await Event.find({});
    const completed = events
      .filter((e) => checkEventCompleted(e))
      .map((e) => e.title);
    res.json({ completed });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch" });
  }
});

app.post("/event", async (req, res) => {
  try {
    const { title = "Untitled", desc = "" } = req.body;
    const ev = new Event({ id: Date.now(), title, desc, results: [] });
    await ev.save();
    const fullData = await getFullData();
    io.emit("update", fullData);
    res.json(ev);
  } catch (e) {
    res.status(500).json({ error: "Error creating event" });
  }
});

app.post("/award", async (req, res) => {
  try {
    const { eventId, player, house, points } = req.body;
    const pts = Number(points) || 0;
    const event = await Event.findOne({ id: Number(eventId) });
    if (event) {
      event.results.unshift({ player, house, points: pts, t: Date.now() });
      await event.save();
    }
    const state = await getOrInitGameState();
    if (state.houses[house] !== undefined) {
      state.houses[house] += pts;
      await state.save();
    }
    const fullData = await getFullData();
    io.emit("update", fullData);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: "Error awarding points" });
  }
});

io.on("connection", async (socket) => {
  console.log("socket connected", socket.id);
  // Only try to fetch data if we are connected to DB.
  // If not, the server wouldn't have started anyway with the new setup.
  try {
    const data = await getFullData();
    socket.emit("update", data);
  } catch (e) {
    console.error("Socket update failed:", e.message);
  }
});

// --- CONNECT DB THEN START SERVER ---
if (!MONGODB_URI) {
  console.error("FATAL: MONGODB_URI is not defined in .env");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log("Connected to MongoDB Atlas");

    // Fix index issues if any
    try {
      await mongoose.connection.collection("events").dropIndex("code_1");
      console.log(
        "✅ SYSTEM FIX: Successfully dropped the conflicting 'code_1' index.",
      );
    } catch (e) {
      if (e.codeName !== "IndexNotFound") {
        // ignore
      }
    }

    // Start Server ONLY after DB is connected
    server.listen(PORT, "0.0.0.0", () => {
      console.log("YUGA server running on 0.0.0.0/", PORT);
      console.log("Database: MongoDB Atlas (Verified Connection)");
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    console.error(
      "❌ HINT: Did you whitelist your IP address in MongoDB Atlas Network Access?",
    );
    process.exit(1); // Stop process if DB fails
  });
