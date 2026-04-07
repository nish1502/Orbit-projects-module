import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar" style={{ height: '72px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', background: 'white' }}>
      <div className="search-container" style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#F8FAFC', padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', width: '320px' }}>
        <Search size={16} color="#94A3B8" />
        <input 
          type="text" 
          placeholder="Search..." 
          className="search-input"
          style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', width: '100%' }}
        />
      </div>

      <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button className="nav-icon-btn" style={{ position: 'relative' }}>
            <Bell size={18} color="#64748B" />
          </button>
          <button className="nav-icon-btn">
            <Settings size={18} color="#64748B" />
          </button>
        </div>
        
        <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '2px', borderLeft: '1px solid var(--border-color)', paddingLeft: '24px' }}>
          <div className="user-info" style={{ display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
            <span className="user-name" style={{ fontSize: '13px', fontWeight: '700' }}>Alex Rivera</span>
            <span className="user-role" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Project Lead</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
