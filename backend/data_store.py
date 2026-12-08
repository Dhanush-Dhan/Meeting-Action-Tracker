import uuid
from datetime import datetime
from typing import List, Dict, Optional

class Meeting:
    def __init__(self, title: str, date: str, attendees: List[str], created_by: str):
        self.id = str(uuid.uuid4())
        self.title = title
        self.date = date  # YYYY-MM-DD format
        self.attendees = attendees
        self.created_by = created_by
        self.tasks = []

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "date": self.date,
            "attendees": self.attendees,
            "created_by": self.created_by,
            "tasks": self.tasks
        }

class Task:
    def __init__(self, meeting_id: str, title: str, assignee: str):
        self.id = str(uuid.uuid4())
        self.meeting_id = meeting_id
        self.title = title
        self.assignee = assignee
        self.status = "To Do"  # To Do, In Progress, Completed

    def to_dict(self):
        return {
            "id": self.id,
            "meeting_id": self.meeting_id,
            "title": self.title,
            "assignee": self.assignee,
            "status": self.status
        }

class DataStore:
    def __init__(self):
        self.meetings: Dict[str, Meeting] = {}
        self.tasks: Dict[str, Task] = {}

    # Meeting operations
    def create_meeting(self, title: str, date: str, attendees: List[str], created_by: str) -> Meeting:
        meeting = Meeting(title, date, attendees, created_by)
        self.meetings[meeting.id] = meeting
        return meeting

    def get_all_meetings(self) -> List[Dict]:
        return [meeting.to_dict() for meeting in self.meetings.values()]

    def get_meeting(self, meeting_id: str) -> Optional[Dict]:
        if meeting_id in self.meetings:
            return self.meetings[meeting_id].to_dict()
        return None

    def get_meetings_by_month(self, year: int, month: int) -> List[Dict]:
        result = []
        for meeting in self.meetings.values():
            try:
                meeting_date = datetime.strptime(meeting.date, "%Y-%m-%d")
                if meeting_date.year == year and meeting_date.month == month:
                    result.append(meeting.to_dict())
            except ValueError:
                continue
        return result

    # Task operations
    def create_task(self, meeting_id: str, title: str, assignee: str) -> Optional[Task]:
        if meeting_id not in self.meetings:
            return None
        
        task = Task(meeting_id, title, assignee)
        self.tasks[task.id] = task
        self.meetings[meeting_id].tasks.append(task.id)
        return task

    def get_all_tasks(self) -> List[Dict]:
        return [task.to_dict() for task in self.tasks.values()]

    def get_tasks_by_user(self, user_name: str) -> List[Dict]:
        return [
            task.to_dict() 
            for task in self.tasks.values() 
            if task.assignee == user_name
        ]

    def get_task(self, task_id: str) -> Optional[Dict]:
        if task_id in self.tasks:
            return self.tasks[task_id].to_dict()
        return None

    def update_task_status(self, task_id: str, status: str) -> Optional[Dict]:
        if task_id in self.tasks:
            self.tasks[task_id].status = status
            return self.tasks[task_id].to_dict()
        return None

    def get_tasks_for_meeting(self, meeting_id: str) -> List[Dict]:
        if meeting_id not in self.meetings:
            return []
        
        task_ids = self.meetings[meeting_id].tasks
        return [
            self.tasks[task_id].to_dict() 
            for task_id in task_ids 
            if task_id in self.tasks
        ]

# Global data store instance
data_store = DataStore()
