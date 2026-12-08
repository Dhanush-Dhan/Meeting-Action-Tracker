const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `API Error: ${response.status}`);
  }
  return response.json();
};

export const api = {
  // Health check
  async getHealth() {
    const response = await fetch(`${BASE_URL}/api/health`);
    return handleResponse(response);
  },

  // Meetings
  async getAllMeetings() {
    const response = await fetch(`${BASE_URL}/api/meetings`);
    return handleResponse(response);
  },

  async getMeeting(meetingId) {
    const response = await fetch(`${BASE_URL}/api/meetings/${meetingId}`);
    return handleResponse(response);
  },

  async createMeeting(title, date, attendees, createdBy) {
    const response = await fetch(`${BASE_URL}/api/meetings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        date,
        attendees,
        created_by: createdBy,
      }),
    });
    return handleResponse(response);
  },

  async getMeetingsByMonth(year, month) {
    const response = await fetch(
      `${BASE_URL}/api/meetings/month/${year}/${month}`
    );
    return handleResponse(response);
  },

  // Tasks
  async getAllTasks() {
    const response = await fetch(`${BASE_URL}/api/tasks`);
    return handleResponse(response);
  },

  async getTasksByUser(userName) {
    const response = await fetch(`${BASE_URL}/api/tasks/user/${userName}`);
    return handleResponse(response);
  },

  async createTask(meetingId, title, assignee) {
    const response = await fetch(
      `${BASE_URL}/api/meetings/${meetingId}/tasks`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, assignee }),
      }
    );
    return handleResponse(response);
  },

  async updateTaskStatus(taskId, status) {
    const response = await fetch(`${BASE_URL}/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    return handleResponse(response);
  },
};
