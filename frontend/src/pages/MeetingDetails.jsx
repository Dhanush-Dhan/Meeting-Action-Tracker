import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { api } from '../api/client';
import { Modal } from '../components/Modal';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export const MeetingDetails = ({ meetingId, onBack }) => {
  const [meeting, setMeeting] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const { createTask } = useApp();

  useEffect(() => {
    const fetchMeeting = async () => {
      try {
        const data = await api.getMeeting(meetingId);
        setMeeting(data);
        setTasks(data.tasks_details || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMeeting();
  }, [meetingId]);

  const handleCreateTask = async (title, assignee) => {
    setCreateLoading(true);
    try {
      const task = await createTask(meetingId, title, assignee);
      setTasks([...tasks, task]);
      setModalOpen(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setCreateLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!meeting) return <div>Meeting not found</div>;

  return (
    <div>
      <button
        onClick={onBack}
        style={{
          marginBottom: '16px',
          padding: '8px 12px',
          backgroundColor: '#eee',
          border: '1px solid #ddd',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        ← Back to Calendar
      </button>

      <ErrorMessage message={error} onClose={() => setError('')} />

      <div style={{ backgroundColor: '#f9f9f9', padding: '16px', borderRadius: '4px', marginBottom: '20px' }}>
        <h2 style={{ margin: '0 0 8px 0' }}>{meeting.title}</h2>
        <p style={{ margin: '4px 0', color: '#666' }}>
          <strong>Date:</strong> {new Date(meeting.date).toLocaleDateString()}
        </p>
        <p style={{ margin: '4px 0', color: '#666' }}>
          <strong>Attendees:</strong> {meeting.attendees.join(', ')}
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3>Tasks</h3>
        <button
          onClick={() => setModalOpen(true)}
          style={{
            padding: '8px 12px',
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          + Add Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <p style={{ color: '#999' }}>No tasks yet</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {tasks.map((task) => (
            <div
              key={task.id}
              style={{
                backgroundColor: '#f9f9f9',
                padding: '12px',
                borderRadius: '4px',
                borderLeft: '4px solid #3498db',
              }}
            >
              <div style={{ fontWeight: 'bold' }}>{task.title}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                <span>Assigned to: {task.assignee}</span>
                <span style={{ marginLeft: '12px' }}>Status: {task.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <AddTaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        attendees={meeting.attendees}
        onSubmit={handleCreateTask}
        loading={createLoading}
      />
    </div>
  );
};

const AddTaskModal = ({ isOpen, onClose, attendees, onSubmit, loading }) => {
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !assignee) {
      setError('Title and assignee are required');
      return;
    }
    try {
      await onSubmit(title, assignee);
      setTitle('');
      setAssignee('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} title="Add Task" onClose={onClose}>
      <ErrorMessage message={error} onClose={() => setError('')} />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Task Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Prepare presentation"
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Assign to *
          </label>
          <select
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box',
            }}
          >
            <option value="">-- Select attendee --</option>
            {attendees.map((person) => (
              <option key={person} value={person}>
                {person}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '8px 16px',
              backgroundColor: '#eee',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '8px 16px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
