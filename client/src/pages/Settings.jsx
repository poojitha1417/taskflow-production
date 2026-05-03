import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Lock, 
  Bell, 
  Moon, 
  Save,
  Mail,
  ShieldCheck,
  FileText,
  Shield
} from 'lucide-react';

const Settings = () => {
  const { user, updateProfile, updatePassword } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    try {
      if (activeTab === 'profile') {
        await updateProfile({ name: formData.name });
        setStatus({ type: 'success', message: 'Profile updated successfully!' });
      } else if (activeTab === 'security') {
        if (formData.newPassword !== formData.confirmPassword) {
          return setStatus({ type: 'error', message: 'Passwords do not match!' });
        }
        await updatePassword({ 
          currentPassword: formData.currentPassword, 
          newPassword: formData.newPassword 
        });
        setStatus({ type: 'success', message: 'Password changed successfully!' });
        setFormData({ ...formData, currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.error || 'Update failed' });
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'security', label: 'Security', icon: <Lock size={18} /> },
    { id: 'preferences', label: 'Preferences', icon: <Bell size={18} /> },
    { id: 'terms', label: 'Terms & Conditions', icon: <FileText size={18} /> },
    { id: 'privacy', label: 'Privacy Policy', icon: <Shield size={18} /> },
  ];

  return (
    <div className="settings-page">
      <header className="page-header">
        <h1>Account Settings</h1>
        <p>Manage your profile, security, and preferences</p>
      </header>

      <div className="settings-container">
        <aside className="settings-tabs glass-card">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </aside>

        <main className="settings-content glass-card">
          {status.message && (
            <div className={`status-message ${status.type}`}>
              {status.message}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            {activeTab === 'profile' && (
              <div className="settings-section">
                <div className="section-header">
                  <User className="section-icon" />
                  <div>
                    <h3>Profile Information</h3>
                    <p>Update your personal details and how others see you.</p>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="input-group">
                    <label>Full Name</label>
                    <div className="input-with-icon">
                      <User size={16} />
                      <input 
                        type="text" 
                        name="name"
                        className="input-field"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <label>Email Address</label>
                    <div className="input-with-icon">
                      <Mail size={16} />
                      <input 
                        type="email" 
                        name="email"
                        className="input-field"
                        value={formData.email}
                        onChange={handleChange}
                        disabled
                      />
                    </div>
                    <p className="input-hint">Email cannot be changed for security reasons.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="settings-section">
                <div className="section-header">
                  <ShieldCheck className="section-icon" />
                  <div>
                    <h3>Security & Password</h3>
                    <p>Ensure your account is using a long, random password to stay secure.</p>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="input-group">
                    <label>Current Password</label>
                    <input 
                      type="password" 
                      name="currentPassword"
                      className="input-field"
                      placeholder="••••••••"
                      value={formData.currentPassword}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="input-group">
                    <label>New Password</label>
                    <input 
                      type="password" 
                      name="newPassword"
                      className="input-field"
                      placeholder="••••••••"
                      value={formData.newPassword}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="input-group">
                    <label>Confirm New Password</label>
                    <input 
                      type="password" 
                      name="confirmPassword"
                      className="input-field"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="settings-section">
                <div className="section-header">
                  <Moon className="section-icon" />
                  <div>
                    <h3>Preferences</h3>
                    <p>Customize your workspace experience.</p>
                  </div>
                </div>

                <div className="preferences-list">
                  <div className="preference-item">
                    <div className="pref-info">
                      <h4>Dark Mode</h4>
                      <p>Use a dark theme for the entire application.</p>
                    </div>
                    <div className="toggle-switch active"></div>
                  </div>
                  <div className="preference-item">
                    <div className="pref-info">
                      <h4>Email Notifications</h4>
                      <p>Receive updates about task assignments and deadlines.</p>
                    </div>
                    <div className="toggle-switch"></div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'terms' && (
              <div className="settings-section">
                <div className="section-header">
                  <FileText className="section-icon" />
                  <div>
                    <h3>Terms and Conditions</h3>
                    <p>Last updated: May 2026</p>
                  </div>
                </div>
                <div className="scroll-content">
                  <h4>1. Acceptance of Terms</h4>
                  <p>By accessing and using TaskFlow, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the service.</p>
                  
                  <h4>2. Use of License</h4>
                  <p>Permission is granted to temporarily use the TaskFlow platform for personal or internal business task management purposes only.</p>
                  
                  <h4>3. Disclaimer</h4>
                  <p>The materials on TaskFlow are provided on an 'as is' basis. TaskFlow makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability.</p>
                  
                  <h4>4. Limitations</h4>
                  <p>In no event shall TaskFlow or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the platform.</p>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="settings-section">
                <div className="section-header">
                  <Shield className="section-icon" />
                  <div>
                    <h3>Privacy Policy</h3>
                    <p>Your privacy is important to us.</p>
                  </div>
                </div>
                <div className="scroll-content">
                  <h4>Information We Collect</h4>
                  <p>We collect information that you provide directly to us, including your name, email address, and any tasks or project data you input into the system.</p>
                  
                  <h4>How We Use Information</h4>
                  <p>We use the information we collect to provide, maintain, and improve our services, and to communicate with you about updates or security alerts.</p>
                  
                  <h4>Data Security</h4>
                  <p>We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information.</p>
                  
                  <h4>Cookies</h4>
                  <p>We use cookies to help us remember and process your login session and understand your preferences for future visits.</p>
                </div>
              </div>
            )}

            {activeTab !== 'terms' && activeTab !== 'privacy' && (
              <div className="settings-footer">
                <button type="submit" className="btn btn-primary">
                  <Save size={18} />
                  <span>Save Changes</span>
                </button>
              </div>
            )}
          </form>
        </main>
      </div>

      <style jsx>{`
        .settings-page {
          padding: 40px;
          max-width: 1000px;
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
        .settings-container {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 32px;
          align-items: start;
        }
        .settings-tabs {
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .tab-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 8px;
          color: var(--text-muted);
          font-weight: 500;
          transition: all 0.2s;
        }
        .tab-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text);
        }
        .tab-item.active {
          background: var(--primary);
          color: white;
        }
        .settings-content {
          padding: 40px;
        }
        .status-message {
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 24px;
          font-size: 0.875rem;
          font-weight: 500;
        }
        .status-message.success {
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
          border: 1px solid rgba(34, 197, 94, 0.2);
        }
        .status-message.error {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }
        .settings-section {
          margin-bottom: 40px;
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .section-header {
          display: flex;
          gap: 16px;
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border);
        }
        .section-icon {
          color: var(--primary);
          flex-shrink: 0;
        }
        .section-header h3 {
          font-size: 1.125rem;
          margin-bottom: 4px;
        }
        .section-header p {
          font-size: 0.875rem;
          color: var(--text-muted);
        }
        .form-grid {
          display: grid;
          gap: 24px;
          max-width: 480px;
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
        .input-hint {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 8px;
        }
        .preferences-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .scroll-content {
          max-height: 400px;
          overflow-y: auto;
          padding-right: 12px;
          font-size: 0.9375rem;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .scroll-content h4 {
          color: var(--text);
          margin: 24px 0 12px;
          font-size: 1rem;
        }
        .scroll-content p {
          margin-bottom: 16px;
        }
        .scroll-content::-webkit-scrollbar {
          width: 6px;
        }
        .scroll-content::-webkit-scrollbar-thumb {
          background: var(--border);
          border-radius: 3px;
        }
        .preference-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .pref-info h4 {
          font-size: 0.9375rem;
          margin-bottom: 4px;
        }
        .pref-info p {
          font-size: 0.8125rem;
          color: var(--text-muted);
        }
        .toggle-switch {
          width: 44px;
          height: 24px;
          background: var(--surface-light);
          border-radius: 12px;
          position: relative;
          cursor: pointer;
          transition: background 0.3s;
        }
        .toggle-switch::after {
          content: '';
          position: absolute;
          width: 18px;
          height: 18px;
          background: white;
          border-radius: 50%;
          top: 3px;
          left: 3px;
          transition: left 0.3s;
        }
        .toggle-switch.active {
          background: var(--primary);
        }
        .toggle-switch.active::after {
          left: 23px;
        }
        .settings-footer {
          padding-top: 24px;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: flex-end;
        }
        @media (max-width: 768px) {
          .settings-container {
            grid-template-columns: 1fr;
          }
          .settings-tabs {
            flex-direction: row;
            overflow-x: auto;
          }
        }
      `}</style>
    </div>
  );
};

export default Settings;
