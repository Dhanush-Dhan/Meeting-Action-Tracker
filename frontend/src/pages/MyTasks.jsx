import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { api } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export const MyTasks = () => {
  const { currentUser } = useApp();
  const [tasks, setTasks] = useState({ 'To Do': [], 'In Progress': [], 'Completed': [] });
  const [draggedTask, setDraggedTask] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [updating, setUpdating] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadTasks = async () => {
      if (!currentUser) return;
      setLoading(true);
      try {
        const data = await api.getTasksByUser(currentUser);
        const organized = { 'To Do': [], 'In Progress': [], 'Completed': [] };
        (data.tasks || []).forEach((task) => {
          organized[task.status].push(task);
        });
        setTasks(organized);
      } catch (err) {
        setErrorMsg(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, [currentUser]);

  const handleDragStart = (e, task, fromStatus) => {
    setDraggedTask({ task, fromStatus });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e, toStatus) => {
    e.preventDefault();
    if (!draggedTask || draggedTask.fromStatus === toStatus) {
      setDraggedTask(null);
      return;
    }

    setUpdating(true);
    try {
      await api.updateTaskStatus(draggedTask.task.id, toStatus);
      // Update local state
      const updated = {
        ...tasks,
        [draggedTask.fromStatus]: tasks[draggedTask.fromStatus].filter(
          (t) => t.id !== draggedTask.task.id
        ),
        [toStatus]: [...tasks[toStatus], { ...draggedTask.task, status: toStatus }],
      };
      setTasks(updated);
      setDraggedTask(null);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>My Tasks</h2>

      <ErrorMessage 
        message={errorMsg || (currentUser ? '' : 'Please enter your name first')} 
        onClose={() => {
          setErrorMsg('');
        }} 
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '16px',
        }}
      >
        {Object.entries({
          'To Do': '#fef3cd',
          'In Progress': '#cfe2ff',
          'Completed': '#d1e7dd',
        }).map(([status, bgColor]) => (
          <div
            key={status}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, status)}
            style={{
              backgroundColor: bgColor,
              borderRadius: '8px',
              padding: '16px',
              minHeight: '400px',
              border: '2px dashed #ccc',
            }}
          >
            <h3 style={{ margin: '0 0 16px 0' }}>{status}</h3>
            {tasks[status] && tasks[status].length === 0 ? (
              <p style={{ color: '#999', textAlign: 'center' }}>Drop tasks here</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {tasks[status] &&
                  tasks[status].map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task, status)}
                      style={{
                        backgroundColor: 'white',
                        padding: '12px',
                        borderRadius: '4px',
                        cursor: updating ? 'not-allowed' : 'grab',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        opacity: updating ? 0.6 : 1,
                      }}
                    >
                      <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                        {task.title}
                      </div>
                      <div style={{ fontSize: '12px', color: '#666' }}>
                        Assigned to: {task.assignee}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
