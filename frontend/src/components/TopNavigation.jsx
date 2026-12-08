import { useApp } from '../context/AppContext.jsx';

export const TopNavigation = ({ currentPage, onNavigate }) => {
  const { currentUser, clearUser } = useApp();

  const handleSwitch = () => {
    clearUser();
    onNavigate('name-entry');
  };

  return (
    <nav style={{
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '12px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
    }}>
      <div style={{ display: 'flex', gap: '24px', flex: 1 }}>
        <button
          onClick={() => onNavigate('calendar')}
          style={{
            background: currentPage === 'calendar' ? '#3498db' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '8px 12px',
            cursor: 'pointer',
            fontSize: '14px',
            borderRadius: '4px',
          }}
        >
          Calendar
        </button>
        <button
          onClick={() => onNavigate('my-tasks')}
          style={{
            background: currentPage === 'my-tasks' ? '#3498db' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '8px 12px',
            cursor: 'pointer',
            fontSize: '14px',
            borderRadius: '4px',
          }}
        >
          My Tasks
        </button>
        <button
          onClick={() => onNavigate('previous-meetings')}
          style={{
            background: currentPage === 'previous-meetings' ? '#3498db' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '8px 12px',
            cursor: 'pointer',
            fontSize: '14px',
            borderRadius: '4px',
          }}
        >
          Previous Meetings
        </button>
      </div>

      <div style={{ textAlign: 'right' }}>
        <span style={{ marginRight: '16px', fontSize: '14px' }}>
          {currentUser}
        </span>
        <button
          onClick={handleSwitch}
          style={{
            background: 'transparent',
            color: '#3498db',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            textDecoration: 'underline',
          }}
        >
          Switch
        </button>
      </div>
    </nav>
  );
};
