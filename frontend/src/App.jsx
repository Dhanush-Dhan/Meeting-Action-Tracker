import { useState, useEffect } from 'react';
import { useApp } from './context/AppContext.jsx';
import { TopNavigation } from './components/TopNavigation';
import { NameEntry } from './pages/NameEntry';
import { Calendar } from './pages/Calendar';
import { MeetingDetails } from './pages/MeetingDetails';
import { MyTasks } from './pages/MyTasks';
import { PreviousMeetings } from './pages/PreviousMeetings';

function App() {
  const { loadUser, currentUser } = useApp();
  const [currentPage, setCurrentPage] = useState('loading');
  const [selectedMeetingId, setSelectedMeetingId] = useState(null);

  useEffect(() => {
    const user = loadUser();
    if (user) {
      setCurrentPage('calendar');
    } else {
      setCurrentPage('name-entry');
    }
  }, [loadUser]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSelectedMeetingId(null);
  };

  const handleSelectMeeting = (meetingId) => {
    setSelectedMeetingId(meetingId);
    setCurrentPage('meeting-details');
  };

  if (currentPage === 'loading') {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;
  }

  if (currentPage === 'name-entry') {
    return (
      <NameEntry
        onContinue={() => setCurrentPage('calendar')}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fafafa' }}>
      <TopNavigation currentPage={currentPage} onNavigate={handleNavigate} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {currentPage === 'calendar' && (
          <Calendar onSelectMeeting={handleSelectMeeting} />
        )}

        {currentPage === 'meeting-details' && selectedMeetingId && (
          <MeetingDetails
            meetingId={selectedMeetingId}
            onBack={() => setCurrentPage('calendar')}
          />
        )}

        {currentPage === 'my-tasks' && (
          <MyTasks />
        )}

        {currentPage === 'previous-meetings' && (
          <PreviousMeetings onSelectMeeting={handleSelectMeeting} />
        )}
      </div>
    </div>
  );
}

export default App;
