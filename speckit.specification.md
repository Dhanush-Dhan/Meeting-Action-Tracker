# MAT Specification

## User Stories & Acceptance Criteria

### Story 1: User Name Entry
**As a** user
**I want to** enter my name and access the app
**So that** the app knows who I am

**Acceptance Criteria:**
- [ ] User sees a name entry screen with a text input field
- [ ] User can type their name and click "Continue"
- [ ] After entering name, user is taken to the calendar screen
- [ ] User can click "Not you? Switch" to change their name
- [ ] Name field is required (cannot be empty)

### Story 2: View Monthly Calendar
**As a** user
**I want to** see a calendar view of meetings by month
**So that** I can find meetings and understand scheduling

**Acceptance Criteria:**
- [ ] Calendar displays current month in a grid format
- [ ] Previous/Next buttons allow navigation between months
- [ ] Meetings are displayed on their respective dates
- [ ] All meetings created by any user are visible
- [ ] "New Meeting" button is visible on the calendar
- [ ] Clicking on a date with a meeting opens meeting details

### Story 3: Create a New Meeting
**As a** user
**I want to** create a new meeting with a date and attendees
**So that** I can schedule meetings and invite people

**Acceptance Criteria:**
- [ ] "New Meeting" button opens a pop-up form
- [ ] Form has fields: title (required), date (required), attendees
- [ ] Attendees are added as tags by typing names and pressing enter
- [ ] Multiple attendees can be added
- [ ] "Create" button saves the meeting
- [ ] "Cancel" button closes the pop-up without saving
- [ ] Meeting appears on the calendar after creation
- [ ] Meetings are visible to all users

### Story 4: View Meeting Details
**As a** user
**I want to** see all details and tasks for a specific meeting
**So that** I can manage action items

**Acceptance Criteria:**
- [ ] Meeting details page shows title, date, and attendees
- [ ] Task list displays all tasks with assignee and status
- [ ] "Add Task" button is visible
- [ ] "Back" link returns to calendar
- [ ] Tasks for this meeting are visible to all users
- [ ] Can add new tasks from this page

### Story 5: Add Tasks to a Meeting
**As a** user
**I want to** add tasks to a meeting and assign them to attendees
**So that** action items are tracked

**Acceptance Criteria:**
- [ ] "Add Task" pop-up opens with fields: title (required), assignee (required)
- [ ] Task title field requires input
- [ ] Assignee is selected from meeting attendees
- [ ] New task appears in task list with status "To Do"
- [ ] Tasks are visible to all users

### Story 6: View My Tasks
**As a** a user
**I want to** see only my assigned tasks organized by status
**So that** I can focus on my work

**Acceptance Criteria:**
- [ ] "My Tasks" screen shows three columns: To Do, In Progress, Completed
- [ ] Only tasks assigned to me are displayed
- [ ] Tasks from all meetings appear here
- [ ] Tasks can be dragged between columns
- [ ] Dragging a task changes its status
- [ ] Status change is visible to other users

### Story 7: Drag and Drop Tasks
**As a** user
**I want to** drag tasks between columns
**So that** I can quickly update task status

**Acceptance Criteria:**
- [ ] Tasks can be dragged from one column to another
- [ ] Dropping a task updates its status
- [ ] To Do → In Progress → Completed columns
- [ ] Status change is persisted and visible to other users

### Story 8: View Previous Meetings
**As a** user
**I want to** see a list of past meetings
**So that** I can reference historical information

**Acceptance Criteria:**
- [ ] "Previous Meetings" screen shows a list of past meetings
- [ ] Each meeting shows: title, date, number of tasks
- [ ] Clicking a meeting opens its details
- [ ] Only meetings with dates in the past are shown

### Story 9: Top Navigation
**As a** user
**I want to** navigate between Calendar, My Tasks, and Previous Meetings
**So that** I can access different parts of the app

**Acceptance Criteria:**
- [ ] Top navigation bar is visible on all screens
- [ ] "Calendar" link takes me to the calendar
- [ ] "My Tasks" link takes me to my task board
- [ ] "Previous Meetings" link takes me to past meetings list
- [ ] Current page is highlighted in navigation
- [ ] User name is displayed in the navigation

### Story 10: Shared Data Between Devices
**As a** user
**I want to** create a meeting on one device and see it on another device
**So that** collaboration works across devices

**Acceptance Criteria:**
- [ ] Meeting created by user A on device 1 is visible to user A on device 2
- [ ] Meeting created by user A is visible to user B on a different device
- [ ] Task status changes by user A are visible to user B
- [ ] Real-time updates are not required (refresh shows latest data)
