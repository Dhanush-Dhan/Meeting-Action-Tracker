# MAT Spec Kit Constitution

## Principles

### 1. Keep It Simple (Demo Only)
- This is a learning project, not production software
- No complex features, edge cases, or premature optimizations
- Focus on core functionality: meetings, tasks, and sharing between devices
- Responsive layout is enough; pixel-perfect design is not required

### 2. Data in the Backend
- All data lives in the backend (FastAPI), never in the browser
- When a meeting is created by one person, it must be visible to another person on a different device
- In-memory storage is acceptable; data loss on server restart is acceptable

### 3. Minimal Authentication
- No passwords, no roles, no complex authentication
- Users type their name; names are matched as typed
- Same person can join from different devices with the same name

### 4. No Creator-Only Checks
- Anyone can add tasks to any meeting
- No edit/delete operations for tasks (scope out)
- No special privileges based on who created something

### 5. Required Field Validation Only
- Only validate required fields: name, meeting title, date, task title
- No complex validation or business logic beyond required fields
- Skip notifications, comments, email integration, calendar integration

### 6. Tech Stack Focus
- Frontend: React + Vite
- Backend: Python + FastAPI
- In-memory data store (no database)
- Simple REST API architecture

### 7. Git History Shows Process
- Commit after each Spec Kit step
- Commits demonstrate the SDD workflow: Constitution → Specification → Plan → Tasks → Implementation
