# Meeting Action Tracker - Quick Start Guide

## Overview
Complete Spec-Driven Development (SDD) implementation of a shared meeting and task tracker using FastAPI backend and React frontend.

## Prerequisites
- Python 3.9+
- Node.js 18+
- Git

## Project Structure
```
simple-mat/
├── backend/              # FastAPI REST API
├── frontend/             # React + Vite app
├── docs/                 # Documentation
├── speckit.*.md          # SDD workflow documents
└── README.md
```

## Development Setup

### 1. Backend Setup & Run
```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Start server
uvicorn main:app --reload
```

✅ Backend available at: http://localhost:8000
📚 API docs: http://localhost:8000/docs

### 2. Frontend Setup & Run
```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

✅ Frontend available at: http://localhost:5173

## Demo - Cross-Device Synchronization

### Browser 1 (Sheba)
1. Open http://localhost:5173
2. Enter name: **Sheba**
3. Click **+ New Meeting**
4. Create meeting:
   - **Title**: Project Discussion
   - **Date**: 2026-09-10
   - **Attendees**: Sheba, Rahul, John
5. Click the meeting in calendar
6. Add 3 tasks:
   - "Prepare presentation" → Rahul
   - "Design document" → Sheba
   - "Review presentation" → John

### Browser 2 (Rahul)
1. Open http://localhost:5173 in new private window/incognito
2. Enter name: **Rahul**
3. See "Project Discussion" meeting on calendar
4. Click **My Tasks** → See only Rahul's task
5. Drag task: **To Do** → **In Progress** → **Completed**

### Back to Browser 1 (Sheba)
1. Refresh page or click calendar
2. Click meeting → See Rahul's task as **Completed**
3. Click **Previous Meetings** → See meeting listed

✅ **Data is synchronized across devices!**

## Available Pages & Features

### Calendar
- Monthly view with previous/next navigation
- View all meetings on their dates
- Create new meetings with attendees
- Click meeting to view details

### Meeting Details
- View meeting title, date, attendees
- See all tasks with assignee and status
- Add new tasks to the meeting
- Task status shown for each task

### My Tasks (Kanban Board)
- Three columns: To Do | In Progress | Completed
- Shows only YOUR tasks (assigned to you)
- Drag tasks between columns to update status
- Real-time sync to backend

### Previous Meetings
- List of all past meetings
- Shows meeting title, date, task count
- Click to view meeting details
- Sort by date (newest first)

## API Endpoints

### Meetings
- `GET /api/meetings` - Get all meetings
- `GET /api/meetings/{id}` - Get meeting details
- `POST /api/meetings` - Create new meeting
- `GET /api/meetings/month/{year}/{month}` - Get meetings for month

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/user/{name}` - Get user's tasks
- `POST /api/meetings/{id}/tasks` - Add task to meeting
- `PUT /api/tasks/{id}` - Update task status

### Health
- `GET /api/health` - API health check

## Environment Variables

### Frontend (`.env` or `.env.local`)
```
VITE_API_BASE_URL=http://localhost:8000
```

### Backend (`.env` - optional)
```
FRONTEND_URL=http://localhost:5173
```

## Important Notes

⚠️ **Data Persistence**
- Data is stored IN-MEMORY only
- Data is **lost when backend restarts**
- Perfect for demo/testing, not production

⚠️ **Real-time Updates**
- Changes require page refresh to appear on other devices
- Not a live collaborative tool (by design)

⚠️ **Authentication**
- No passwords or login
- Names matched as typed
- Anyone can claim to be anyone

## Troubleshooting

### Frontend won't start
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Backend import errors
```bash
cd backend
pip install --upgrade -r requirements.txt
```

### CORS errors
- Ensure backend is running on http://localhost:8000
- Check CORS settings in `backend/main.py`

### Port already in use
```bash
# Frontend (use different port)
npm run dev -- --port 5174

# Backend (use different port)
uvicorn main:app --port 8001 --reload
```

Then update `.env` with correct URLs

## Deployment Ready

### Backend → Render
1. Push repo to GitHub
2. Create Render Web Service
3. Build: `pip install -r requirements.txt`
4. Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Set env: `FRONTEND_URL=` your Vercel URL

### Frontend → Vercel
1. Push repo to GitHub  
2. Import in Vercel
3. Root: `frontend/`
4. Env: `VITE_API_BASE_URL=` your Render URL

## Git Workflow - SDD Commits

This project demonstrates spec-driven development:
```
1. Constitution  → Core principles
2. Specification → User stories + acceptance criteria
3. Plan          → Technical architecture
4. Tasks         → Implementation breakdown
5. Commits       → Code following the spec
```

View with: `git log --oneline`

## Project Status

✅ **COMPLETE** - Ready for:
- Local testing & demo
- Learning SDD workflow
- Deployment to Render + Vercel
- Cross-device functionality verification

## Next Steps

1. **Test locally** - Run both servers, test cross-browser
2. **Deploy backend** - Render Web Service
3. **Deploy frontend** - Vercel
4. **Full demo** - Open deployed URLs in 2 browsers

---

**Built with Spec-Driven Development (SDD)**
GitHub Spec Kit workflow demonstrated through git history
