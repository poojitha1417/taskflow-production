import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { 
  FolderKanban, 
  Plus, 
  Search, 
  Filter,
  MoreVertical,
  Calendar,
  Users
} from 'lucide-react';
import ProjectModal from '../components/ProjectModal';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/projects');
        setProjects(res.data);
      } catch (error) {
        console.error('Failed to fetch projects', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleProjectCreated = (newProject) => {
    setProjects([newProject, ...projects]);
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="p-8">Loading Projects...</div>;

  return (
    <div className="projects-page">
      <header className="page-header">
        <div>
          <h1>Projects</h1>
          <p>You have {projects.length} active projects</p>
        </div>
        {user?.role === 'ADMIN' && (
          <button className="btn btn-primary" onClick={() => setIsProjectModalOpen(true)}>
            <Plus size={18} />
            <span>New Project</span>
          </button>
        )}
      </header>

      <div className="toolbar glass-card">
        <div className="search-bar">
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <button className="btn-outline btn"><Filter size={18} /> Sort</button>
        </div>
      </div>

      <div className="projects-list-grid">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            className="project-card glass-card"
            onClick={() => navigate(`/projects/${project.id}`)}
          >
            <div className="project-card-header">
              <div className="project-icon">
                <FolderKanban size={24} />
              </div>
              <button className="icon-btn"><MoreVertical size={18} /></button>
            </div>
            
            <div className="project-card-body">
              <h3>{project.name}</h3>
              <p>{project.description || 'No description provided.'}</p>
            </div>

            <div className="project-card-footer">
              <div className="meta-item">
                <Users size={14} />
                <span>{project._count?.members || 0} Members</span>
              </div>
              <div className="meta-item">
                <Calendar size={14} />
                <span>{new Date(project.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div className="empty-state">
            <p>No projects found matching your search.</p>
          </div>
        )}
      </div>

      <ProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)}
        onProjectCreated={handleProjectCreated}
      />

      <style jsx>{`
        .projects-page {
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
        .toolbar {
          display: flex;
          justify-content: space-between;
          padding: 16px 24px;
          margin-bottom: 32px;
          border-radius: 12px;
        }
        .search-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
          max-width: 400px;
        }
        .search-bar input {
          background: none;
          border: none;
          color: var(--text);
          width: 100%;
          font-size: 0.9375rem;
        }
        .toolbar-actions {
          display: flex;
          gap: 12px;
        }
        .projects-list-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }
        .project-card {
          padding: 24px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
        }
        .project-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary);
          box-shadow: 0 12px 20px -10px rgba(0,0,0,0.3);
        }
        .project-card-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .project-icon {
          width: 48px;
          height: 48px;
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .project-card-body h3 {
          margin-bottom: 8px;
          font-size: 1.125rem;
        }
        .project-card-body p {
          color: var(--text-muted);
          font-size: 0.875rem;
          line-height: 1.5;
          margin-bottom: 24px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .project-card-footer {
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid var(--border);
          display: flex;
          gap: 16px;
        }
        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .empty-state {
          grid-column: 1 / -1;
          text-align: center;
          padding: 60px;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default Projects;
