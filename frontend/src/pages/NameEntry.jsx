import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { ErrorMessage } from '../components/ErrorMessage';

export const NameEntry = ({ onContinue }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { setUser } = useApp();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter your name');
      return;
    }
    setUser(trimmedName);
    onContinue();
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '0 auto',
      padding: '40px 20px',
      textAlign: 'center',
    }}>
      <h1>Meeting Action Tracker</h1>
      <p style={{ color: '#666', marginBottom: '24px' }}>
        Enter your name to get started
      </p>

      <ErrorMessage message={error} onClose={() => setError('')} />

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
          placeholder="Your name"
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            marginBottom: '16px',
            boxSizing: 'border-box',
          }}
          autoFocus
        />
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Continue
        </button>
      </form>
    </div>
  );
};
