from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import os
from data_store import data_store

app = FastAPI(title="Meeting Action Tracker API", version="0.1.0")

# CORS configuration
origins = [
    "http://localhost:5173",  # Vite dev server
    "http://localhost:3000",  # Alternative React dev
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
]

# Add Vercel URL if present in environment
if os.getenv("FRONTEND_URL"):
    origins.append(os.getenv("FRONTEND_URL"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response models
class CreateMeetingRequest(BaseModel):
    title: str
    date: str  # YYYY-MM-DD
    attendees: List[str]
    created_by: str

class CreateTaskRequest(BaseModel):
    title: str
    assignee: str

class UpdateTaskRequest(BaseModel):
    status: str

# Health check endpoint
@app.get("/api/health")
async def health_check():
    return {"status": "ok"}

# Meeting endpoints
@app.get("/api/meetings")
async def get_all_meetings():
    return {"meetings": data_store.get_all_meetings()}

@app.get("/api/meetings/{meeting_id}")
async def get_meeting(meeting_id: str):
    meeting = data_store.get_meeting(meeting_id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    
    # Add tasks details
    meeting["tasks_details"] = data_store.get_tasks_for_meeting(meeting_id)
    return meeting

@app.post("/api/meetings")
async def create_meeting(request: CreateMeetingRequest):
    if not request.title or not request.date or not request.created_by:
        raise HTTPException(status_code=400, detail="Title, date, and created_by are required")
    
    if not request.attendees:
        raise HTTPException(status_code=400, detail="At least one attendee is required")
    
    meeting = data_store.create_meeting(
        title=request.title,
        date=request.date,
        attendees=request.attendees,
        created_by=request.created_by
    )
    return meeting.to_dict()

@app.get("/api/meetings/month/{year}/{month}")
async def get_meetings_by_month(year: int, month: int):
    if month < 1 or month > 12:
        raise HTTPException(status_code=400, detail="Month must be between 1 and 12")
    
    meetings = data_store.get_meetings_by_month(year, month)
    return {"meetings": meetings}

# Task endpoints
@app.get("/api/tasks")
async def get_all_tasks():
    return {"tasks": data_store.get_all_tasks()}

@app.get("/api/tasks/user/{user_name}")
async def get_tasks_for_user(user_name: str):
    tasks = data_store.get_tasks_by_user(user_name)
    return {"tasks": tasks}

@app.post("/api/meetings/{meeting_id}/tasks")
async def add_task_to_meeting(meeting_id: str, request: CreateTaskRequest):
    if not request.title or not request.assignee:
        raise HTTPException(status_code=400, detail="Title and assignee are required")
    
    task = data_store.create_task(meeting_id, request.title, request.assignee)
    if not task:
        raise HTTPException(status_code=404, detail="Meeting not found")
    
    return task.to_dict()

@app.put("/api/tasks/{task_id}")
async def update_task(task_id: str, request: UpdateTaskRequest):
    if not request.status:
        raise HTTPException(status_code=400, detail="Status is required")
    
    valid_statuses = ["To Do", "In Progress", "Completed"]
    if request.status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Status must be one of: {', '.join(valid_statuses)}")
    
    task = data_store.update_task_status(task_id, request.status)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    return task

@app.get("/")
async def root():
    return {"message": "Meeting Action Tracker API", "docs": "/docs"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
