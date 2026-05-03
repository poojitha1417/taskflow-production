import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, 
  Users, 
  Calendar, 
  MoreHorizontal,
  ChevronLeft,
  Search,
  Filter
} from 'lucide-react';
import TaskModal from '../components/TaskModal';
import MemberModal from '../components/MemberModal';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await api.get(`/projects/${id}`);
        setProject(res.data);
      } catch (error) {
        console.error('Failed to fetch project', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  const handleTaskCreated = (newTask) => {
    setProject({
      ...project,
      tasks: [...(project.tasks || []), newTask]
    });
  };

  const handleMemberAdded = (newMember) => {
    setProject({
      ...project,
      members: [...(project.members || []), newMember]
    });
  };

  if (loading) return <div className="p-8">Loading Project...</div>;
  if (!project) return <div className="p-8">Project not found.</div>;

  const columns = [
    { id: 'TODO', label: 'To Do', color: '#94a3b8' },
    { id: 'IN_PROGRESS', label: 'In Progress', color: '#f59e0b' },
    { id: 'DONE', label: 'Completed', color: '#22c55e' },
  ];

  const getTasksByStatus = (status) => {
    let tasks = project.tasks?.filter(t => t.status === status) || [];
    if (priorityFilter !== 'ALL') {
      tasks = tasks.filter(t => t.priority === priorityFilter);
    }
    return tasks;
  };

  return (
    <div className="project-detail-page">
      <header className="detail-header">
        <div className="header-left">
          <button onClick={() => navigate('/')} className="back-btn">
            <ChevronLeft size={20} />
          </button>
          <div>
            <div className="breadcrumb">Projects / {project.name}</div>
            <div className="title-row">
              <h1>{project.name}</h1>
              <button className="btn btn-primary btn-sm" onClick={() => setShowTaskModal(true)}>
                <Plus size={16} />
                <span>Add Task</span>
              </button>
            </div>
          </div>
        </div>
        <div className="header-right">
        </div>
      </header>

      <div className="board-toolbar">
        <div className="search-bar">
          <Search size={18} color="var(--text-muted)" />
          <input type="text" placeholder="Search tasks..." />
        </div>
        <div className="toolbar-actions">
          <select 
            className="btn-outline btn filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="ALL">Filter</option>
            <option value="HIGH">High Priority</option>
            <option value="MEDIUM">Medium Priority</option>
            <option value="LOW">Low Priority</option>
          </select>
          <button className="btn-outline btn" onClick={() => setShowMemberModal(true)}>
            <Users size={18} /> Members
          </button>
        </div>
      </div>

      <div className="kanban-board">
        {columns.map(col => (
          <div key={col.id} className="board-column">
            <div className="column-header">
              <div className="column-title">
                <span className="dot" style={{ background: col.color }}></span>
                <h3>{col.label}</h3>
                <span className="count">{getTasksByStatus(col.id).length}</span>
              </div>
              <button className="icon-btn"><MoreHorizontal size={18} /></button>
            </div>
            
            <div className="task-list">
              {getTasksByStatus(col.id).map(task => (
                <div key={task.id} className="task-card glass-card">
                  <div className="task-priority-row">
                    <span className={`badge badge-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                    <button className="icon-btn"><MoreHorizontal size={14} /></button>
                  </div>
                  <h4>{task.title}</h4>
                  <p>{task.description}</p>
                  <div className="task-footer">
                    <div className="task-date">
                      <Calendar size={14} />
                      <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}</span>
                    </div>
                    {task.assignee && (
                      <div className="assignee-avatar" title={task.assignee.name}>
                        {task.assignee.name.charAt(0)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <button className="add-task-inline" onClick={() => setShowTaskModal(true)}>
                <Plus size={16} />
                <span>Add Task</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <TaskModal 
        isOpen={showTaskModal}
        onClose={() => setShowTaskModal(false)}
        onTaskCreated={handleTaskCreated}
        projectId={id}
        members={project.members}
      />

      <MemberModal 
        isOpen={showMemberModal}
        onClose={() => setShowMemberModal(false)}
        onMemberAdded={handleMemberAdded}
        projectId={id}
      />

      <style jsx>{`
        .project-detail-page {
          padding: 40px 60px;
          height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .board-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }
        .project-info {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .project-info h1 {
          font-size: 2.25rem;
          margin-bottom: 8px;
        }
        .back-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
        }
        .breadcrumb {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 4px;
        }
        .title-row {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .btn-sm {
          padding: 8px 16px;
          font-size: 0.875rem;
        }
        .board-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .member-stack {
          display: flex;
          align-items: center;
        }
        .member-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--surface-light);
          border: 2px solid var(--surface);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 600;
          margin-left: -8px;
        }
        .member-avatar:first-child { margin-left: 0; }
        .add-member-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px dashed var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 8px;
          color: var(--text-muted);
        }
        .board-toolbar {
          display: flex;
          justify-content: space-between;
          margin-bottom: 24px;
        }
        .search-bar {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 8px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          width: 300px;
        }
        .search-bar input {
          background: none;
          border: none;
          color: var(--text);
          font-size: 0.875rem;
          width: 100%;
        }
        .toolbar-actions {
          display: flex;
          gap: 12px;
        }
        .filter-select {
          appearance: none;
          background-color: var(--surface);
          color: var(--text);
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolygon points='22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3'%3E%3C/polygon%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: left 12px center;
          padding-left: 40px !important;
          cursor: pointer;
          border: 1px solid var(--border);
        }
        .filter-select option {
          background-color: var(--surface);
          color: var(--text);
        }
        .kanban-board {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          overflow-x: auto;
          padding-bottom: 20px;
        }
        .board-column {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          min-width: 300px;
        }
        .column-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding: 0 4px;
        }
        .column-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .column-title h3 {
          font-size: 0.875rem;
          font-weight: 600;
        }
        .count {
          font-size: 0.75rem;
          background: var(--surface-light);
          padding: 2px 8px;
          border-radius: 10px;
          color: var(--text-muted);
        }
        .task-list {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 12px;
          overflow-y: auto;
        }
        .task-card {
          padding: 16px;
          cursor: grab;
        }
        .task-priority-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }
        .task-card h4 {
          font-size: 0.9375rem;
          margin-bottom: 8px;
        }
        .task-card p {
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-bottom: 16px;
          line-height: 1.4;
        }
        .task-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .task-date {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .assignee-avatar {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.625rem;
          font-weight: 700;
          color: white;
        }
        .add-task-inline {
          width: 100%;
          padding: 12px;
          border: 1px dashed var(--border);
          border-radius: 8px;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 0.8125rem;
          transition: all 0.2s;
        }
        .add-task-inline:hover {
          background: rgba(255, 255, 255, 0.03);
          color: var(--text);
          border-style: solid;
        }
      `}</style>
    </div>
  );
};

export default ProjectDetail;
