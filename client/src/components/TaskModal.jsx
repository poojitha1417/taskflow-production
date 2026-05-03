import React, { useState } from 'react';
import { X, Type, AlignLeft, Calendar, Flag, User } from 'lucide-react';
import api from '../utils/api';

const TaskModal = ({ isOpen, onClose, onTaskCreated, projectId, members }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: '',
    assigneeId: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/tasks', { ...formData, projectId });
      onTaskCreated(res.data);
      onClose();
      setFormData({
        title: '',
        description: '',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: '',
        assigneeId: '',
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-card">
        <header className="modal-header">
          <h2>Add New Task</h2>
          <button onClick={onClose} className="close-btn">
            <X size={20} />
          </button>
        </header>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Task Title</label>
            <div className="input-with-icon">
              <Type size={18} />
              <input 
                type="text" 
                className="input-field"
                placeholder="What needs to be done?"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Description</label>
            <div className="input-with-icon items-start">
              <AlignLeft size={18} style={{ marginTop: '12px' }} />
              <textarea 
                className="input-field"
                placeholder="Add more details..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="3"
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="input-group">
              <label>Priority</label>
              <div className="input-with-icon">
                <Flag size={18} />
                <select 
                  className="input-field"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label>Due Date</label>
              <div className="input-with-icon">
                <Calendar size={18} />
                <input 
                  type="date" 
                  className="input-field"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="input-group">
            <label>Assignee</label>
            <div className="input-with-icon">
              <User size={18} />
              <select 
                className="input-field"
                value={formData.assigneeId}
                onChange={(e) => setFormData({ ...formData, assigneeId: e.target.value })}
              >
                <option value="">Unassigned</option>
                {members?.map(m => (
                  <option key={m.user.id} value={m.user.id}>
                    {m.user.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.2s ease;
        }
        .modal-content {
          width: 100%;
          max-width: 600px;
          padding: 32px;
          animation: slideUp 0.3s ease;
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-with-icon :global(svg) {
          position: absolute;
          left: 16px;
          color: var(--text-muted);
          z-index: 1;
        }
        .input-with-icon .input-field {
          padding-left: 44px;
        }
        .items-start {
          align-items: flex-start;
        }
        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 32px;
        }
        .error-message {
          padding: 12px;
          background: rgba(239, 68, 68, 0.1);
          color: var(--error);
          border-radius: 8px;
          margin-bottom: 20px;
          font-size: 0.875rem;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default TaskModal;
