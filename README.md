# Meeting Action Tracker (MAT)

A simple shared meeting and task tracker built with Spec-Driven Development (SDD) using GitHub Spec Kit.

## Project Structure

```
simple-mat/
├── frontend/              # React + Vite frontend
├── backend/               # FastAPI backend
├── docs/                  # Documentation and BRD
├── speckit.*.md          # Spec Kit workflow documents
└── README.md
```

## Spec-Driven Development Workflow

This project follows the GitHub Spec Kit methodology:

1. **Constitution** (`speckit.constitution.md`) - Core principles
2. **Specification** (`speckit.specification.md`) - User stories and acceptance criteria
3. **Plan** (`speckit.plan.md`) - Technical architecture and decisions
4. **Tasks** (`speckit.tasks.md`) - Detailed implementation tasks
5. **Implementation** - Code commits matching the task breakdown

## Quick Start

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at: `http://localhost:8000`
API docs: `http://localhost:8000/docs`

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

### Environment Variables

**Frontend** (`.env` or `.env.local`):
```
VITE_API_BASE_URL=http://localhost:8000
```

**Backend** (no env vars needed for demo)

## Demo Scenario

1. **Browser 1** (Sheba):
   - Enter name "Sheba"
   - Create "Project Discussion" meeting on 2026-09-10
   - Add attendees: Sheba, Rahul, John
   - Add three tasks:
     - Prepare presentation (assigned to Rahul)
     - Design document (assigned to Sheba)
     - Review presentation (assigned to John)

2. **Browser 2** (Rahul):
   - Enter name "Rahul"
   - Verify meeting appears
   - Go to "My Tasks" - should see only his task
   - Drag task from "To Do" → "In Progress" → "Completed"

3. **Browser 1** (Sheba):
   - Refresh "My Tasks" or go back to meeting
   - Verify Rahul's task shows as "Completed"
   - Check "Previous Meetings" to see the meeting

## Key Features

- ✅ Shared calendar view
- ✅ Create meetings with attendees
- ✅ Add tasks to meetings
- ✅ Personal task board (Kanban style)
- ✅ Drag and drop task status updates
- ✅ Previous meetings history
- ✅ Cross-device synchronization
- ❌ No authentication (simple name entry)
- ❌ No database (in-memory only)
- ❌ No real-time updates (refresh to see changes)

## Limitations

- **Data Persistence**: Data is lost when backend restarts
- **Real-time Sync**: Changes require page refresh to appear on other devices
- **No Authentication**: Names are matched as typed; anyone can claim to be anyone
- **No Validation**: Beyond required fields, no complex validation
- **Free Tier**: Render's free tier sleeps after 15 minutes of inactivity

## Deployment

### Backend (Render)
1. Create new Web Service from GitHub repository
2. Build command: `pip install -r requirements.txt`
3. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Environment variable: `FRONTEND_URL` = your Vercel URL (for CORS)

### Frontend (Vercel)
1. Import repository from GitHub
2. Root directory: `frontend/`
3. Environment variable: `VITE_API_BASE_URL` = your Render backend URL
4. Auto-deploys on push to main

## Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, react-beautiful-dnd
- **Backend**: FastAPI, Uvicorn, Python 3.9+
- **Data**: In-memory Python dictionaries
- **Deployment**: Vercel (frontend), Render (backend)

## Notes

- This is a learning project demonstrating SDD workflow
- Not meant for production use
- In-memory data storage for simplicity
- Cross-browser testing recommended to verify cross-device sync

## Git History

The commit history shows the SDD workflow:
1. Initial spec files (constitution, specification, plan, tasks)
2. Backend implementation by task phase
3. Frontend implementation by task phase
4. Testing and deployment
