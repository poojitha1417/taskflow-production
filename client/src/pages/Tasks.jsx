import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { 
  CheckSquare, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter,
  Calendar,
  ExternalLink
} from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const statusFilter = searchParams.get('status') || 'ALL';

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get('/tasks/dashboard/stats'); // Wait, stats only returns counts.
        // I need a way to fetch actual tasks. 
        // Let's check if the backend has a GET /tasks endpoint.
        const tasksRes = await api.get('/tasks'); 
        setTasks(tasksRes.data);
      } catch (error) {
        console.error('Failed to fetch tasks', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = statusFilter === 'ALL' || task.status === statusFilter;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.project?.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'DONE': return <CheckSquare size={16} color="#22c55e" />;
      case 'IN_PROGRESS': return <Clock size={16} color="#f59e0b" />;
      case 'TODO': return <AlertCircle size={16} color="#94a3b8" />;
      default: return null;
    }
  };

  if (loading) return <div className="p-8">Loading Tasks...</div>;

  return (
    <div className="tasks-page">
      <header className="page-header">
        <div>
          <h1>Tasks</h1>
          <p>Manage and track your responsibilities</p>
        </div>
      </header>

      <div className="toolbar glass-card">
        <div className="search-bar">
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search tasks or projects..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${statusFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => setSearchParams({ status: 'ALL' })}
          >
            All
          </button>
          <button 
            className={`filter-tab ${statusFilter === 'TODO' ? 'active' : ''}`}
            onClick={() => setSearchParams({ status: 'TODO' })}
          >
            To Do
          </button>
          <button 
            className={`filter-tab ${statusFilter === 'IN_PROGRESS' ? 'active' : ''}`}
            onClick={() => setSearchParams({ status: 'IN_PROGRESS' })}
          >
            In Progress
          </button>
          <button 
            className={`filter-tab ${statusFilter === 'DONE' ? 'active' : ''}`}
            onClick={() => setSearchParams({ status: 'DONE' })}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="tasks-container glass-card">
        <table className="tasks-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map(task => (
              <tr key={task.id}>
                <td>
                  <div className="task-title-cell">
                    <span className="task-title">{task.title}</span>
                  </div>
                </td>
                <td>
                  <span className="project-tag">{task.project?.name}</span>
                </td>
                <td>
                  <div className="status-cell">
                    {getStatusIcon(task.status)}
                    <span>{task.status.replace('_', ' ')}</span>
                  </div>
                </td>
                <td>
                  <span className={`badge badge-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </td>
                <td>
                  <div className="date-cell">
                    <Calendar size={14} />
                    <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}</span>
                  </div>
                </td>
                <td>
                  <button 
                    className="icon-btn" 
                    onClick={() => navigate(`/projects/${task.projectId}`)}
                    title="View Project"
                  >
                    <ExternalLink size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTasks.length === 0 && (
          <div className="empty-state">
            <p>No tasks found for this view.</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .tasks-page {
          padding: 40px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .page-header {
          margin-bottom: 40px;
        }
        .page-header h1 {
          font-size: 2rem;
          margin-bottom: 8px;
        }
        .page-header p {
          color: var(--text-muted);
        }
        .toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 24px;
          margin-bottom: 24px;
          border-radius: 12px;
          gap: 20px;
        }
        .search-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }
        .search-bar input {
          background: none;
          border: none;
          color: var(--text);
          width: 100%;
          font-size: 0.9375rem;
        }
        .filter-tabs {
          display: flex;
          background: var(--surface-light);
          padding: 4px;
          border-radius: 8px;
          gap: 4px;
        }
        .filter-tab {
          padding: 6px 16px;
          border-radius: 6px;
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--text-muted);
          transition: all 0.2s;
        }
        .filter-tab:hover {
          color: var(--text);
        }
        .filter-tab.active {
          background: var(--primary);
          color: white;
        }
        .tasks-container {
          overflow: hidden;
        }
        .tasks-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .tasks-table th {
          padding: 16px 24px;
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 1px;
          border-bottom: 1px solid var(--border);
        }
        .tasks-table td {
          padding: 16px 24px;
          border-bottom: 1px solid var(--border);
          font-size: 0.875rem;
        }
        .tasks-table tr:last-child td {
          border-bottom: none;
        }
        .task-title {
          font-weight: 500;
        }
        .project-tag {
          font-size: 0.75rem;
          background: var(--surface-light);
          padding: 4px 8px;
          border-radius: 6px;
          color: var(--text-muted);
        }
        .status-cell {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8125rem;
        }
        .date-cell {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
          font-size: 0.8125rem;
        }
        .icon-btn {
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .icon-btn:hover {
          color: var(--primary);
        }
        .empty-state {
          padding: 60px;
          text-align: center;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default Tasks;
