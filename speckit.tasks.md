# MAT Implementation Tasks

## Phase 1: Backend Foundation

### Task 1.1: Backend Project Setup
- [ ] Create `backend/` folder structure
- [ ] Create `main.py` with FastAPI app
- [ ] Create `requirements.txt` with dependencies (fastapi, uvicorn, python-multipart, pydantic)
- [ ] Create `data_store.py` with in-memory data structure
- [ ] Add CORS middleware configuration
- [ ] Test: `uvicorn main:app --reload` runs without errors

### Task 1.2: Data Models
- [ ] Define Meeting model (id, title, date, attendees, tasks, created_by)
- [ ] Define Task model (id, meeting_id, title, assignee, status)
- [ ] Create data initialization in data_store.py
- [ ] Test: Models work correctly in Python

### Task 1.3: API Endpoints - Meetings
- [ ] `GET /api/meetings` - Return all meetings
- [ ] `GET /api/meetings/{id}` - Return single meeting details
- [ ] `POST /api/meetings` - Create new meeting
- [ ] `GET /api/meetings/month/{year}/{month}` - Filter meetings by month
- [ ] Test: All endpoints work in Swagger UI

### Task 1.4: API Endpoints - Tasks
- [ ] `GET /api/tasks` - Return all tasks
- [ ] `GET /api/tasks/user/{name}` - Return tasks for a user
- [ ] `POST /api/meetings/{id}/tasks` - Add task to meeting
- [ ] `PUT /api/tasks/{id}` - Update task status
- [ ] Test: All endpoints work in Swagger UI

### Task 1.5: API Endpoints - Utility
- [ ] `GET /api/health` - Health check endpoint
- [ ] Test: Health check returns 200

## Phase 2: Frontend Foundation

### Task 2.1: Frontend Project Setup
- [ ] Create `frontend/` with Vite + React template
- [ ] Install dependencies (react, react-dom, axios/fetch)
- [ ] Create `.env.example` with `VITE_API_BASE_URL`
- [ ] Configure Vite to use environment variables
- [ ] Test: `npm run dev` runs without errors

### Task 2.2: API Client Setup
- [ ] Create `src/api/client.js` for API calls
- [ ] Create helper functions for each endpoint
- [ ] Handle CORS and error responses
- [ ] Test: Health check call works from browser

### Task 2.3: Global State Management
- [ ] Create Context API setup for user state (name, authenticated)
- [ ] Create Context for meetings
- [ ] Create Context for tasks
- [ ] Create custom hooks for state access
- [ ] Test: State management works

### Task 2.4: Utility Components
- [ ] Create TopNavigation component
- [ ] Create LoadingSpinner component
- [ ] Create ErrorMessage component
- [ ] Create Modal/Dialog component for forms

## Phase 3: Core Screens

### Task 3.1: Name Entry Screen
- [ ] Create NameEntry component
- [ ] Name input field
- [ ] Continue button (validate required)
- [ ] Store name in context
- [ ] Navigate to calendar on success
- [ ] Test: Name entry works, navigates to calendar

### Task 3.2: Calendar Screen
- [ ] Create Calendar component
- [ ] Display current month in grid
- [ ] Previous/Next month navigation
- [ ] Show meetings on calendar dates
- [ ] Display all meetings (not just current month)
- [ ] "New Meeting" button visible
- [ ] Clicking meeting date opens details
- [ ] Test: Calendar displays correctly

### Task 3.3: Create Meeting Modal
- [ ] Create CreateMeetingModal component
- [ ] Title input field (required)
- [ ] Date picker (required)
- [ ] Attendee tag input
- [ ] Multiple attendees support
- [ ] Create and Cancel buttons
- [ ] Submit to backend
- [ ] Clear form on success
- [ ] Test: Can create meeting, appears on calendar

### Task 3.4: Meeting Details Screen
- [ ] Create MeetingDetails component
- [ ] Display title, date, attendees
- [ ] Display tasks list
- [ ] "Add Task" button
- [ ] "Back to Calendar" link
- [ ] Show task assignee and status
- [ ] Test: Meeting details display correctly

### Task 3.5: Add Task Modal
- [ ] Create AddTaskModal component
- [ ] Title input (required)
- [ ] Assignee dropdown (from meeting attendees, required)
- [ ] Create and Cancel buttons
- [ ] Submit to backend
- [ ] Update meeting tasks on success
- [ ] Test: Can add task to meeting

## Phase 4: Task Board

### Task 4.1: My Tasks Screen
- [ ] Create MyTasks component
- [ ] Three columns: To Do, In Progress, Completed
- [ ] Load user's tasks from backend
- [ ] Filter tasks by current user (assignee)
- [ ] Display task cards with title and meeting info
- [ ] Test: Shows only user's tasks

### Task 4.2: Drag and Drop
- [ ] Install react-beautiful-dnd or similar
- [ ] Implement drag and drop between columns
- [ ] Update task status on drop
- [ ] Send status update to backend
- [ ] Reflect changes immediately
- [ ] Test: Drag and drop works, persists on backend

### Task 4.3: Task Card Component
- [ ] Create TaskCard component
- [ ] Display task title
- [ ] Display meeting title
- [ ] Display assignee
- [ ] Display current status
- [ ] Style based on status
- [ ] Test: Task cards display correctly

## Phase 5: Previous Meetings

### Task 5.1: Previous Meetings Screen
- [ ] Create PreviousMeetings component
- [ ] Load past meetings from backend
- [ ] Filter meetings with past dates
- [ ] Display: title, date, task count
- [ ] Click to view meeting details
- [ ] Sort by date (newest first)
- [ ] Test: Shows only past meetings

## Phase 6: Integration & Polish

### Task 6.1: Navigation Integration
- [ ] Wire up TopNavigation to all screens
- [ ] Current page highlighting
- [ ] Display user name in navigation
- [ ] "Switch" link back to name entry
- [ ] Test: Navigation works on all screens

### Task 6.2: Error Handling
- [ ] Handle API errors gracefully
- [ ] Show error messages to user
- [ ] Handle network failures
- [ ] Retry logic for failed requests
- [ ] Test: Errors handled gracefully

### Task 6.3: Loading States
- [ ] Show loading spinner during API calls
- [ ] Disable buttons during submission
- [ ] Show loading state on screens
- [ ] Test: Loading states work

### Task 6.4: Responsive Design
- [ ] Mobile-friendly layout
- [ ] Tablet optimization
- [ ] Desktop layout
- [ ] Mobile navigation drawer (optional)
- [ ] Test: Works on different screen sizes

## Phase 7: Testing & Deployment

### Task 7.1: Cross-Device Testing
- [ ] Test: Create meeting in browser 1, see in browser 2
- [ ] Test: User can see meetings from other users
- [ ] Test: Task status changes visible across devices
- [ ] Test: Multiple users scenario (Sheba, Rahul, John)
- [ ] Document any limitations

### Task 7.2: Backend Deployment (Render)
- [ ] Create GitHub repository
- [ ] Set up Render Web Service
- [ ] Configure environment variables
- [ ] Test: Backend accessible from public URL
- [ ] Test: API endpoints work from public URL

### Task 7.3: Frontend Deployment (Vercel)
- [ ] Deploy frontend to Vercel
- [ ] Set environment variables for backend URL
- [ ] Configure root directory to `frontend/`
- [ ] Test: Frontend accessible from public URL
- [ ] Test: Frontend communicates with backend

### Task 7.4: Demo Verification
- [ ] Run full demo scenario:
  1. Browser 1 (Sheba): Create meeting 2026-09-10
  2. Add three tasks to meeting
  3. Browser 2 (Rahul): Enter Rahul, see meeting
  4. Rahul views My Tasks
  5. Drag task to In Progress, then Completed
  6. Browser 1: Refresh, see task as Completed
  7. Check Previous Meetings
- [ ] Document demo results

### Task 7.5: Documentation
- [ ] Update README.md with setup instructions
- [ ] Document API endpoints
- [ ] Add troubleshooting guide
- [ ] Note about Render free tier sleep behavior
- [ ] Test: README instructions work

## Implementation Order
1. Backend setup and API (Tasks 1.1-1.5)
2. Frontend setup and state (Tasks 2.1-2.4)
3. Name entry and calendar (Tasks 3.1-3.3)
4. Meeting details and tasks (Tasks 3.4-3.5)
5. Task board with drag and drop (Tasks 4.1-4.3)
6. Previous meetings (Task 5.1)
7. Navigation and error handling (Task 6.1-6.3)
8. Responsive design (Task 6.4)
9. Testing and deployment (Tasks 7.1-7.5)

## Definition of Done
- Code follows SDD principles (spec-driven)
- All stories in specification have matching implementation
- Cross-device data sharing works
- Code is committed with meaningful messages showing workflow
- Demo scenario passes
- Deployed to Vercel and Render
