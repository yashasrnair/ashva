# YUGA — Live Sports Fest Scoreboard

Real-time scoreboard and results platform for **YUGA '26**, a multi-event house sports fest. Venue admins submit results from the ground, super admins verify them, and house points update live on every connected screen.

**Live:** https://yuga26.vercel.app

## Features

- **Real-time updates.** Socket.IO pushes the scoreboard to every client the moment results are approved, edited or deleted, with no polling or refresh.
- **Two-stage results workflow.** Venue admins submit results, and super admins approve or reject them. Duplicate submissions for an already-completed event are rejected automatically.
- **Role-based admin access.** There are separate *venue* and *super* admin roles, and credentials are loaded from environment variables.
- **Server-side validation.** Each submission has exactly 4 placings, valid houses only, numeric points, and points in non-increasing order (1st ≥ 2nd ≥ 3rd ≥ 4th).
- **Consistent point accounting.** Editing or deleting an event's results reverses the old points before applying the new ones, so house totals never drift.
- **Audit log.** Every login, submission, approval, edit, deletion and status change is written to MongoDB with the admin and a timestamp.
- **Google Drive gallery proxy.** The server lists and streams event photos and videos through a Google service account and caches media on disk. Clients never see the credentials and repeat loads skip Drive entirely.
- **Event lifecycle control.** The fest can be set to `LIVE`, `PAUSED` or `ENDED`, and the change is broadcast to all clients.
- **Health check.** `GET /health` reports the database connection state for uptime monitoring.

## Tech Stack

| Layer | Tech |
| --- | --- |
| Backend | Node.js, Express, Socket.IO |
| Database | MongoDB Atlas, Mongoose |
| Integrations | Google Drive API (service account) |
| Frontend | React 18, Vite, Tailwind CSS, React Router |
| Hosting | Vercel (frontend) |

## Architecture

```
React (Vercel) ──HTTP──► Express API ──► MongoDB Atlas
      ▲                      │
      └──── Socket.IO ◄──────┘  (live score pushes)
                             │
                             └──► Google Drive API ──► local media cache
```

## API Reference

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | Service and database health |
| GET | `/state` | Full scoreboard: house totals, events, results |
| GET | `/event-status` | Current fest status |
| GET | `/completed-events` | Titles of events that have results |
| POST | `/admin-login` | Authenticate as venue or super admin |
| POST | `/submit-results` | Venue admin submits results for an event |
| GET | `/pending-submissions` | Submissions awaiting verification |
| POST | `/verify-submission` | Approve or reject a submission |
| POST | `/edit-results` | Correct an event's results (reverses old points) |
| POST | `/delete-event` | Delete an event and deduct its points |
| POST | `/update-event-status` | Set `LIVE` / `PAUSED` / `ENDED` |
| GET | `/logs` | Latest 100 audit log entries |
| GET | `/api/drive/listFolder?folderId=` | List gallery folder contents |
| GET | `/api/drive/media?id=` | Stream a gallery file (cached) |

**Socket.IO events:** `update` (full state), `new-submission`, `submission-updated`, `results-edited`, `status-update`.

### Example: submit results

```http
POST /submit-results
Content-Type: application/json

{
  "event": "100m Sprint",
  "subCategory": "main",
  "submittedBy": "venue-admin",
  "results": [
    { "player": "Arjun", "house": "red",    "points": 10 },
    { "player": "Meera", "house": "blue",   "points": 7 },
    { "player": "Rahul", "house": "green",  "points": 5 },
    { "player": "Sneha", "house": "yellow", "points": 3 }
  ]
}
```

## Running Locally

**Prerequisites:** Node.js 18+, a MongoDB Atlas cluster (or local MongoDB), and optionally a Google Cloud service account with Drive read access for the gallery.

### Backend

```bash
cd server
npm install
cp .env.example .env   # fill in the values below
node index.js          # runs on http://localhost:4000
```

`server/.env`:

```env
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>
SUPER_ADMINS={"admin1":"<password>"}
VENUE_ADMIN_USERNAME=<username>
VENUE_ADMIN_PASSWORD=<password>
# Gallery (optional): raw or base64 JSON key, or a path to the key file
GOOGLE_SERVICE_ACCOUNT_KEY=
GOOGLE_SERVICE_ACCOUNT_FILE=
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

`frontend/.env`:

```env
VITE_SERVER_URL=http://localhost:4000
VITE_DRIVE_ROOT_FOLDER_ID=<gallery folder id>
```

## Project Structure

```
ashva/
├── server/
│   ├── index.js        # Express API, Socket.IO, schemas, Drive proxy
│   └── package.json
└── frontend/
    └── src/
        ├── components/ # Scoreboard, PointsTable, AdminPanel, Gallery, …
        └── App.jsx
```

## Roadmap

- Token-based (JWT) auth middleware on all admin routes
- Atomic point updates (`$inc` / transactions) for concurrent approvals
- Split `index.js` into routes, controllers and models
- Rate limiting and a CORS allow-list
- Redis-backed media cache shared across instances
