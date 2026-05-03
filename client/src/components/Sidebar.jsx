import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, LogOut, CheckSquare, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="app-logo">
          <div className="logo-box">
            <CheckSquare size={24} color="white" />
          </div>
          <span>TaskFlow</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/projects" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FolderKanban size={20} />
          <span>Projects</span>
        </NavLink>
        <div className="nav-section">ACCOUNT</div>
        <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">{user?.name?.charAt(0)}</div>
          <div className="user-details">
            <p className="name">{user?.name}</p>
            <p className="role">{user?.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>

      <style jsx>{`
        .sidebar {
          width: 260px;
          height: 100vh;
          background: var(--surface);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          position: fixed;
          left: 0;
          top: 0;
          z-index: 100;
        }
        .sidebar-header {
          padding: 30px 24px;
        }
        .app-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: 'Outfit', sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
        }
        .logo-box {
          background: var(--primary);
          padding: 8px;
          border-radius: 10px;
          display: flex;
        }
        .sidebar-nav {
          flex: 1;
          padding: 0 16px;
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          color: var(--text-muted);
          border-radius: 10px;
          margin-bottom: 4px;
          transition: all 0.2s ease;
        }
        .nav-item:hover {
          color: var(--text);
          background: rgba(255, 255, 255, 0.05);
        }
        .nav-item.active {
          color: white;
          background: var(--primary);
        }
        .nav-section {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          margin: 24px 16px 8px;
          letter-spacing: 1px;
        }
        .sidebar-footer {
          padding: 24px;
          border-top: 1px solid var(--border);
        }
        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }
        .avatar {
          width: 40px;
          height: 40px;
          background: var(--primary-hover);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: white;
        }
        .user-details .name {
          font-size: 0.875rem;
          font-weight: 600;
          color: white;
        }
        .user-details .role {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          color: #ef4444;
          border-radius: 8px;
          transition: background 0.2s;
        }
        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.1);
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
