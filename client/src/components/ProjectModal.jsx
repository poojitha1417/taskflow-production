import React, { useState } from 'react';
import { X, Layout, AlignLeft } from 'lucide-react';
import api from '../utils/api';

const ProjectModal = ({ isOpen, onClose, onProjectCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/projects', formData);
      onProjectCreated(res.data);
      onClose();
      setFormData({ name: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-card">
        <header className="modal-header">
          <h2>Create New Project</h2>
          <button onClick={onClose} className="close-btn">
            <X size={20} />
          </button>
        </header>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Project Name</label>
            <div className="input-with-icon">
              <Layout size={18} />
              <input 
                type="text" 
                className="input-field"
                placeholder="e.g. Website Redesign"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                autoFocus
              />
            </div>
          </div>

          <div className="input-group">
            <label>Description (Optional)</label>
            <div className="input-with-icon items-start">
              <AlignLeft size={18} style={{ marginTop: '12px' }} />
              <textarea 
                className="input-field"
                placeholder="Briefly describe the project goals..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="4"
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Project'}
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
          max-width: 500px;
          padding: 32px;
          animation: slideUp 0.3s ease;
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .close-btn {
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .close-btn:hover {
          color: var(--text);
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
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ProjectModal;
