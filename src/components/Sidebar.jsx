import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Briefcase, 
  Users, 
  Plus,
  Rocket
} from 'lucide-react';

const Sidebar = ({ onCreateProject }) => {
  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
    { name: 'Tasks', icon: <CheckSquare size={18} />, path: '/tasks' },
    { name: 'Projects', icon: <Briefcase size={18} />, path: '/projects' },
    { name: 'Team', icon: <Users size={18} />, path: '/team' },
  ];

  return (
    <aside className="sidebar" style={{ width: '240px', background: 'white', borderRight: '1px solid var(--border-color)', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="sidebar-header" style={{ padding: '32px 24px' }}>
        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="logo-icon" style={{ width: '32px', height: '32px', background: 'var(--primary-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <Rocket size={18} fill="white" />
          </div>
          <span className="logo-brand" style={{ fontSize: '18px', fontWeight: '800' }}>Orbit</span>
        </div>
      </div>

      <nav className="sidebar-nav" style={{ flex: 1, padding: '0 12px' }}>
        <div style={{ padding: '0 12px', marginBottom: '12px', fontSize: '10px', fontWeight: '800', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>WORKSPACE</div>
        {navItems.map((item) => (
          <NavLink 
            key={item.name} 
            to={item.path} 
            className="nav-item"
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 12px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              color: isActive ? 'var(--primary-color)' : 'var(--text-secondary)',
              background: isActive ? '#F1F5F9' : 'transparent',
              textDecoration: 'none'
            })}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer" style={{ padding: '24px' }}>
        <button 
          className="btn btn-primary" 
          onClick={onCreateProject}
          style={{ width: '100%', justifyContent: 'center', padding: '12px', borderRadius: '10px', fontWeight: '700' }}
        >
          <Plus size={18} />
          <span>New Project</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
