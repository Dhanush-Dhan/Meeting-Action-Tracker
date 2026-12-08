export const ErrorMessage = ({ message, onClose }) => (
  message && (
    <div style={{
      backgroundColor: '#fee',
      color: '#c33',
      padding: '12px 16px',
      borderRadius: '4px',
      marginBottom: '16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#c33',
            cursor: 'pointer',
            fontSize: '18px',
          }}
        >
          ×
        </button>
      )}
    </div>
  )
);
