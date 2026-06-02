import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Upload,
  BarChart3,
  History,
  LogOut,
  User,
  Zap,
} from 'lucide-react';

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { key: 'upload', label: 'New Experiment', icon: Upload, path: '/upload' },
  { key: 'results', label: 'Results', icon: BarChart3, path: '/results' },
  { key: 'history', label: 'History', icon: History, path: '/history' },
];

function Sidebar({ user, onLogout, active }) {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-header">
        <div className="sidebar-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="sidebar-logo-icon">
            <Zap size={22} />
          </div>
          <div>
            <div className="sidebar-logo-text">AutoML</div>
            <div className="sidebar-logo-sub">Benchmarking</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`nav-link ${active === item.key ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        {user ? (
          <>
            <div className="nav-link" style={{ cursor: 'default', marginBottom: '4px' }}>
              <User size={18} />
              <span style={{ fontSize: '13px' }}>{user.username}</span>
            </div>
            <button className="nav-link" onClick={onLogout} style={{ color: '#ef4444' }}>
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <button
            className="nav-link"
            onClick={() => navigate('/login')}
            style={{ color: '#6366f1' }}
          >
            <User size={18} />
            Sign In
          </button>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
