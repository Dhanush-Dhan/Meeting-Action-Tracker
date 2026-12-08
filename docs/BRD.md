# Meeting Action Tracker (MAT) - Business Requirements Document

## Overview
MAT is a shared meeting and task tracker. There is no login, no password, and no roles: a person just types a name.

## Key Features
1. **Name Entry**: Users enter their name to access the application
2. **Shared Calendar**: Monthly grid view of meetings with navigation
3. **Create Meeting**: Pop-up to create new meetings with attendees
4. **Meeting Details**: View tasks and attendees for a specific meeting
5. **My Tasks**: Personal task board with kanban-style columns
6. **Previous Meetings**: List of past meetings

## Screens Flow
1. Name entry → name field and Continue button
   - "Not you? Switch" link to change name
2. Shared calendar → monthly grid with meetings and "+ New Meeting" button
3. Create Meeting (pop-up) → title, date, attendees as tags
4. Meeting details → title, date, attendees, task list with assignee and status
5. My Tasks → three columns (To Do, In Progress, Completed) with draggable cards
6. Previous Meetings → list with title, date, and task count

## Navigation
- Top navigation: Calendar, My Tasks, Previous Meetings
- Each person sees only their own tasks in "My Tasks"
- Anyone can add tasks to any meeting

## Constraints
- No authentication or passwords
- No creator-only checks
- No edit/delete for tasks
- Names matched as typed
- Required fields: name, meeting title, date, task title
- No database (in-memory data storage)
- Data is lost when backend restarts

## Technology Requirements
- Frontend: React with Vite
- Backend: Python REST API with FastAPI
- Data Storage: In-memory (backend only)
- Deployment: Frontend on Vercel, Backend on Render
