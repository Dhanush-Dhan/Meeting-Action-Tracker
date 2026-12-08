# MAT Technical Plan

## Architecture Overview

```
┌─────────────────┐
│  Frontend       │
│  (React/Vite)   │
│  on Vercel      │
└────────┬────────┘
         │ HTTPS
         ↓
┌─────────────────────────────────┐
│  Backend API (FastAPI)          │
│  on Render                      │
│  - In-memory data store         │
│  - CORS enabled                 │
└────────────────────────────────┘
```

## Technology Stack

### Frontend
- **Framework:** React 18+
- **Build Tool:** Vite
- **HTTP Client:** Fetch API or Axios
- **UI State:** React hooks + Context API
- **Drag & Drop:** react-beautiful-dnd or react-dnd
- **Styling:** Tailwind CSS or plain CSS
- **Calendar:** Custom grid component or react-calendar

### Backend
- **Framework:** FastAPI (Python 3.9+)
- **HTTP Server:** Uvicorn
- **Data Storage:** In-memory Python dictionaries/lists
- **CORS:** FastAPI CORS middleware
- **Port:** 8000 (development), $PORT (Render)

### Deployment
- **Frontend:** Vercel (auto-deploy from main branch)
- **Backend:** Render Web Service
- **Environment Variables:**
  - Frontend: `VITE_API_BASE_URL` (e.g., https://mat-backend.onrender.com)
  - Backend: (none required for demo)

## Data Model

### In-Memory Data Structure
```python
{
  "meetings": [
    {
      "id": "uuid",
      "title": "string",
      "date": "YYYY-MM-DD",
      "attendees": ["name1", "name2"],
      "tasks": ["task_id1", "task_id2"],
      "created_by": "string"
    }
  ],
  "tasks": [
    {
      "id": "uuid",
      "meeting_id": "uuid",
      "title": "string",
      "assignee": "string",
      "status": "To Do" | "In Progress" | "Completed"
    }
  ]
}
```

## API Endpoints

### Meetings
- `GET /api/meetings` - Get all meetings
- `GET /api/meetings/{id}` - Get meeting details
- `POST /api/meetings` - Create new meeting
  - Body: `{ title, date, attendees }`
- `GET /api/meetings/month/{year}/{month}` - Get meetings for a month

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/user/{name}` - Get tasks for a user
- `POST /api/meetings/{id}/tasks` - Add task to meeting
  - Body: `{ title, assignee }`
- `PUT /api/tasks/{id}` - Update task status
  - Body: `{ status }`

### Utility
- `GET /api/health` - Health check

## Project Structure

```
simple-mat/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── routes/
│   ├── data_store.py
│   ├── requirements.txt
│   └── .env.example
├── docs/
│   ├── BRD.md
│   └── MOCKUP.md
├── speckit.constitution.md
├── speckit.specification.md
├── speckit.plan.md
├── speckit.tasks.md
└── README.md
```

## Development Workflow

### Setup
1. Frontend: `cd frontend && npm install && npm run dev`
2. Backend: `cd backend && pip install -r requirements.txt && uvicorn main:app --reload`
3. Frontend accessible at `http://localhost:5173`
4. Backend accessible at `http://localhost:8000`
5. API docs at `http://localhost:8000/docs`

### Key Implementation Notes
- Use UUID for all IDs
- Timestamps in ISO 8601 format (YYYY-MM-DD for dates)
- CORS headers allow requests from Vercel URL
- No persistence between server restarts
- Stateless API (all data in memory)

## Deployment Checklist

### Backend (Render)
- [ ] Create new Web Service from GitHub repo
- [ ] Set Root Directory: `.` (or `backend/` if monorepo)
- [ ] Build Command: `pip install -r requirements.txt`
- [ ] Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- [ ] Add Environment Variable: `FRONTEND_URL` = Vercel URL (for CORS)
- [ ] Use Render's free tier (may sleep after 15 min inactivity)

### Frontend (Vercel)
- [ ] Import repository from GitHub
- [ ] Set Root Directory: `frontend/`
- [ ] Environment Variables:
  - `VITE_API_BASE_URL` = Render backend URL
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `dist`

## Testing Strategy
- Manual testing through the browser
- Cross-device testing (two browsers)
- Scenario: Create meeting in one browser, view in another
- Task drag-and-drop verification
- Status synchronization verification
