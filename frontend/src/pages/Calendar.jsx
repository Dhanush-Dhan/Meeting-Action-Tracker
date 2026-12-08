import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Modal } from '../components/Modal';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

const CreateMeetingModal = ({ isOpen, onClose, onSubmit, loading }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [attendees, setAttendees] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !date || !attendees) {
      setError('All fields are required');
      return;
    }
    try {
      const attendeeList = attendees.split(',').map((a) => a.trim());
      await onSubmit(title, date, attendeeList);
      setTitle('');
      setDate('');
      setAttendees('');
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} title="Create Meeting" onClose={onClose}>
      <ErrorMessage message={error} onClose={() => setError('')} />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Meeting Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Project Discussion"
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
            Date *
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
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
            Attendees (comma-separated) *
          </label>
          <input
            type="text"
            value={attendees}
            onChange={(e) => setAttendees(e.target.value)}
            placeholder="e.g., John, Jane, Bob"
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
            {loading ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export const Calendar = ({ onSelectMeeting }) => {
  const { meetings, loading, refreshMeetings } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const { createMeeting } = useApp();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1));
  };

  const handleCreateMeeting = async (title, date, attendees) => {
    setCreateLoading(true);
    try {
      await createMeeting(title, date, attendees);
      await refreshMeetings();
    } finally {
      setCreateLoading(false);
    }
  };

  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y, m) => new Date(y, m, 1).getDay();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const getMeetingsForDate = (day) => {
    if (!day) return [];
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return meetings.filter((m) => m.date === dateStr);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <button
            onClick={handlePrevMonth}
            style={{
              padding: '8px 12px',
              marginRight: '8px',
              backgroundColor: '#eee',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            ← Previous
          </button>
          <span style={{ fontSize: '18px', fontWeight: 'bold', marginRight: '8px' }}>
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </span>
          <button
            onClick={handleNextMonth}
            style={{
              padding: '8px 12px',
              backgroundColor: '#eee',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Next →
          </button>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          style={{
            padding: '8px 16px',
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          + New Meeting
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '1px',
          backgroundColor: '#ddd',
          border: '1px solid #ddd',
        }}
      >
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div
            key={day}
            style={{
              backgroundColor: '#f5f5f5',
              padding: '8px',
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: '12px',
            }}
          >
            {day}
          </div>
        ))}

        {days.map((day, idx) => {
          const dayMeetings = day ? getMeetingsForDate(day) : [];
          return (
            <div
              key={idx}
              style={{
                backgroundColor: 'white',
                padding: '8px',
                minHeight: '100px',
                verticalAlign: 'top',
                fontSize: '12px',
                borderRight: '1px solid #ddd',
                borderBottom: '1px solid #ddd',
              }}
            >
              {day && (
                <>
                  <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{day}</div>
                  {dayMeetings.map((meeting) => (
                    <div
                      key={meeting.id}
                      onClick={() => onSelectMeeting(meeting.id)}
                      style={{
                        backgroundColor: '#e3f2fd',
                        padding: '4px',
                        borderRadius: '3px',
                        marginBottom: '2px',
                        cursor: 'pointer',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                      }}
                      title={meeting.title}
                    >
                      {meeting.title}
                    </div>
                  ))}
                </>
              )}
            </div>
          );
        })}
      </div>

      <CreateMeetingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateMeeting}
        loading={createLoading}
      />
    </div>
  );
};
