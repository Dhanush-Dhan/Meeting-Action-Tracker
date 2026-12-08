import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const PreviousMeetings = ({ onSelectMeeting }) => {
  const { meetings, loading } = useApp();
  const [sortOrder, setSortOrder] = useState('desc');

  const previousMeetings = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const past = meetings.filter((m) => {
      const meetingDate = new Date(m.date);
      return meetingDate < today;
    });

    return past.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });
  }, [meetings, sortOrder]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Previous Meetings</h2>
        <button
          onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
          style={{
            padding: '8px 12px',
            backgroundColor: '#eee',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
          }}
        >
          Sort: {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
        </button>
      </div>

      {previousMeetings.length === 0 ? (
        <p style={{ color: '#999' }}>No previous meetings yet</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {previousMeetings.map((meeting) => (
            <div
              key={meeting.id}
              onClick={() => onSelectMeeting(meeting.id)}
              style={{
                backgroundColor: '#f9f9f9',
                padding: '16px',
                borderRadius: '4px',
                cursor: 'pointer',
                border: '1px solid #eee',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f0f0f0';
                e.currentTarget.style.borderColor = '#ddd';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f9f9f9';
                e.currentTarget.style.borderColor = '#eee';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ margin: '0 0 4px 0' }}>{meeting.title}</h3>
                  <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
                    {new Date(meeting.date).toLocaleDateString()}
                  </p>
                </div>
                <div
                  style={{
                    backgroundColor: '#e3f2fd',
                    padding: '8px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: '#3498db',
                  }}
                >
                  {meeting.tasks.length} task{meeting.tasks.length !== 1 ? 's' : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
