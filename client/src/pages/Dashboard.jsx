import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ListTodo, 
  TrendingUp,
  Plus,
  MoreVertical
} from 'lucide-react';
import ProjectModal from '../components/ProjectModal';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, projectsRes] = await Promise.all([
          api.get('/tasks/dashboard/stats'),
          api.get('/projects')
        ]);
        setStats(statsRes.data);
        setProjects(projectsRes.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleProjectCreated = (newProject) => {
    setProjects([newProject, ...projects]);
  };

  if (loading) return <div className="p-8">Loading Dashboard...</div>;

  const statCards = [
    { label: 'Total Tasks', value: stats?.total || 0, icon: <ListTodo color="#6366f1" />, bg: 'rgba(99, 102, 241, 0.1)' },
    { label: 'Completed', value: stats?.done || 0, icon: <CheckCircle2 color="#22c55e" />, bg: 'rgba(34, 197, 94, 0.1)' },
    { label: 'In Progress', value: stats?.inProgress || 0, icon: <Clock color="#f59e0b" />, bg: 'rgba(245, 158, 11, 0.1)' },
    { label: 'Overdue', value: stats?.overdue || 0, icon: <AlertCircle color="#ef4444" />, bg: 'rgba(239, 68, 68, 0.1)' },
  ];

  return (
    <div className="dashboard-page">
      <header className="page-header">
        <div>
          <h1>Welcome back, {user?.name.split(' ')[0]}!</h1>
          <p>Here's what's happening with your projects today.</p>
        </div>
        {user?.role === 'ADMIN' && (
          <button className="btn btn-primary" onClick={() => setIsProjectModalOpen(true)}>
            <Plus size={18} />
            <span>New Project</span>
          </button>
        )}
      </header>

      <div className="stats-grid">
        {statCards.map((stat, i) => (
          <div 
            key={i} 
            className="stat-card glass-card clickable-card"
            onClick={() => {
              const statusMap = {
                'Completed': 'DONE',
                'In Progress': 'IN_PROGRESS',
                'Overdue': 'ALL' // Or implement an OVERDUE filter specifically
              };
              const status = statusMap[stat.label] || 'ALL';
              navigate(`/tasks?status=${status}`);
            }}
          >
            <div className="stat-icon" style={{ background: stat.bg }}>
              {stat.icon}
            </div>
            <div className="stat-info">
              <p className="stat-label">{stat.label}</p>
              <h2 className="stat-value">{stat.value}</h2>
            </div>
            <div className="stat-trend">
              <TrendingUp size={14} color="#22c55e" />
              <span>+2%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <section className="projects-section">
          <div className="section-header">
            <h3>Recent Projects</h3>
            <button className="text-btn" onClick={() => navigate('/projects')}>View All</button>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="project-card glass-card"
                onClick={() => navigate(`/projects/${project.id}`)}
              >
                <div className="project-header">
                  <div className="project-icon-box">
                    {project.name.charAt(0)}
                  </div>
                  <button className="icon-btn"><MoreVertical size={18} /></button>
                </div>
                <h4>{project.name}</h4>
                <p className="project-desc">{project.description || 'No description provided.'}</p>
                <div className="project-footer">
                  <div className="project-stats">
                    <span>{project._count?.tasks} Tasks</span>
                    <span>•</span>
                    <span>{project._count?.members} Members</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)}
        onProjectCreated={handleProjectCreated}
      />

      <style jsx>{`
        .dashboard-page {
          padding: 40px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }
        .page-header h1 {
          font-size: 2rem;
          margin-bottom: 8px;
        }
        .page-header p {
          color: var(--text-muted);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          margin-bottom: 48px;
        }
        .stat-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
          position: relative;
        }
        .clickable-card {
          cursor: pointer;
          transition: all 0.2s;
        }
        .clickable-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary);
        }
        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stat-label {
          color: var(--text-muted);
          font-size: 0.875rem;
          margin-bottom: 4px;
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
        }
        .stat-trend {
          position: absolute;
          top: 24px;
          right: 24px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          color: #22c55e;
          font-weight: 600;
        }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .text-btn {
          color: var(--primary);
          font-weight: 600;
          font-size: 0.875rem;
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        .project-card {
          padding: 24px;
          transition: transform 0.2s ease;
          cursor: pointer;
        }
        .project-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary);
        }
        .project-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .project-icon-box {
          width: 48px;
          height: 48px;
          background: var(--surface-light);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: var(--primary);
          font-size: 1.25rem;
        }
        .project-card h4 {
          margin-bottom: 8px;
          font-size: 1.125rem;
        }
        .project-desc {
          color: var(--text-muted);
          font-size: 0.875rem;
          margin-bottom: 24px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .project-footer {
          margin-top: auto;
        }
        .project-stats {
          display: flex;
          gap: 12px;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 16px;
        }
        .progress-bar {
          height: 6px;
          background: var(--surface-light);
          border-radius: 3px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
        }
        .icon-btn {
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
