import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../api/client';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [meetings, setMeetings] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load meetings on mount
  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const data = await api.getAllMeetings();
        setMeetings(data.meetings || []);
      } catch (err) {
        console.error('Failed to load meetings:', err);
      }
    };
    fetchMeetings();
  }, []);

  // Set user
  const setUser = (name) => {
    setCurrentUser(name);
    localStorage.setItem('currentUser', name);
  };

  // Load user from localStorage
  const loadUser = () => {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
      setCurrentUser(saved);
      return saved;
    }
    return null;
  };

  // Clear user
  const clearUser = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  // Create meeting
  const createMeeting = async (title, date, attendees) => {
    setLoading(true);
    setError(null);
    try {
      const meeting = await api.createMeeting(
        title,
        date,
        attendees,
        currentUser
      );
      setMeetings([...meetings, meeting]);
      return meeting;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Load tasks for user
  const loadUserTasks = async (userName) => {
    try {
      const data = await api.getTasksByUser(userName);
      setTasks(data.tasks || []);
    } catch (err) {
      console.error('Failed to load tasks:', err);
    }
  };

  // Create task
  const createTask = async (meetingId, title, assignee) => {
    setLoading(true);
    setError(null);
    try {
      const task = await api.createTask(meetingId, title, assignee);
      setTasks([...tasks, task]);
      return task;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update task status
  const updateTaskStatus = async (taskId, status) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await api.updateTaskStatus(taskId, status);
      setTasks(tasks.map((t) => (t.id === taskId ? updated : t)));
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Refresh meetings
  const refreshMeetings = async () => {
    try {
      const data = await api.getAllMeetings();
      setMeetings(data.meetings || []);
    } catch (err) {
      console.error('Failed to refresh meetings:', err);
    }
  };

  const value = {
    currentUser,
    meetings,
    tasks,
    loading,
    error,
    setUser,
    loadUser,
    clearUser,
    createMeeting,
    loadUserTasks,
    createTask,
    updateTaskStatus,
    refreshMeetings,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
