import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Plus } from 'lucide-react';

const ProjectsListView = ({ projects, onCreateProject }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('Active');

  const getDayDiff = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="projects-list-page animate-fade-in">
      <header className="page-header">
        <div className="title-section">
          <h1>Projects</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Manage and track your organization's active initiatives.
          </p>
        </div>
        <div className="header-actions" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div className="tab-group" style={{ display: 'flex', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
            <button 
              className={`tab-btn ${filter === 'Active' ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: '13px', fontWeight: '600', borderRadius: '6px', background: filter === 'Active' ? 'white' : 'transparent', color: filter === 'Active' ? 'var(--primary-color)' : 'var(--text-secondary)', boxShadow: filter === 'Active' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' }}
              onClick={() => setFilter('Active')}
            >
              Active
            </button>
            <button 
              className={`tab-btn ${filter === 'Archived' ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: '13px', fontWeight: '600', borderRadius: '6px', background: filter === 'Archived' ? 'white' : 'transparent', color: filter === 'Archived' ? 'var(--primary-color)' : 'var(--text-secondary)', boxShadow: filter === 'Archived' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' }}
              onClick={() => setFilter('Archived')}
            >
              Archived
            </button>
          </div>
          <button className="btn btn-secondary">
            <Filter size={14} />
            <span>Filters</span>
          </button>
          <button className="btn btn-primary" onClick={onCreateProject}>
            <Plus size={14} />
            <span>Create Project</span>
          </button>
        </div>
      </header>

      <div className="projects-grid">
        {projects.map((project) => {
          const daysLeft = getDayDiff(project.endDate);
          const isDelayed = daysLeft < 0 && project.progress < 100;
          const isAtRisk = daysLeft >= 0 && daysLeft <= 3 && project.progress < 100;

          return (
            <div 
              key={project.id} 
              className="project-card card"
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              <div className="card-top">
                <span className={`badge ${project.department === 'ENGINEERING' ? 'badge-blue' : project.department === 'MARKETING' ? 'badge-neutral' : project.department === 'PRODUCT' ? 'badge-green' : 'badge-neutral'}`}>
                  {project.department}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {isDelayed && <span className="badge badge-red">Delayed</span>}
                  <span className={`badge ${project.status === 'ACTIVE' ? 'badge-blue' : project.status === 'AT_RISK' ? 'badge-red' : 'badge-green'}`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <h3 className="project-title">{project.name}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="progress-section" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700' }}>
                    {daysLeft < 0 ? 'Passed' : `${daysLeft} days left`}
                  </span>
                  <span style={{ fontSize: '11px', color: isAtRisk ? 'var(--status-red)' : 'var(--text-muted)', fontWeight: '700' }}>
                    {project.progress}%
                  </span>
                </div>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ 
                      width: `${project.progress}%`,
                      background: isDelayed ? 'var(--status-red)' : (isAtRisk ? '#F59E0B' : (project.progress === 100 ? 'var(--status-green)' : 'var(--primary-color)'))
                    }}
                  />
                </div>
              </div>

              <div className="card-footer" style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
                <span className="owner-name" style={{ color: 'var(--text-muted)', fontSize: '11px', fontWeight: '600' }}>{project.owner.name}</span>
                <div className="card-metrics" style={{ display: 'flex', gap: '12px' }}>
                  <div className="metric" style={{ display: 'flex', gap: '4px', alignItems: 'baseline' }}>
                    <span style={{ fontSize: '13px', fontWeight: '800' }}>{project.taskCount}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>TASKS</span>
                  </div>
                  {project.overdueCount > 0 && (
                    <div className="metric" style={{ display: 'flex', gap: '4px', alignItems: 'baseline' }}>
                      <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--status-red)' }}>{project.overdueCount}</span>
                      <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>OVERDUE</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div className="project-card new-project-card card" onClick={onCreateProject} style={{ borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Plus size={24} style={{ marginBottom: '8px' }} />
          <h3 style={{ fontSize: '14px', fontWeight: '700' }}>Start New Project</h3>
          <p style={{ fontSize: '12px' }}>Define a new initiative.</p>
        </div>
      </div>

      <div className="stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginTop: '40px' }}>
        <div className="metric-card card">
          <div className="metric-label">TOTAL BUDGET</div>
          <div className="metric-value">$1.24M</div>
          <div style={{ fontSize: '11px', color: 'var(--status-green)', fontWeight: '700', marginTop: '4px' }}>↑ 12% vs last quarter</div>
        </div>
        <div className="metric-card card">
          <div className="metric-label">ACTIVE PROJECTS</div>
          <div className="metric-value">18</div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Across 6 Departments</div>
        </div>
        <div className="metric-card card">
          <div className="metric-label">AVG. COMPLETION</div>
          <div className="metric-value">64.8%</div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Historical velocity: 2.4/wk</div>
        </div>
        <div className="metric-card card">
          <div className="metric-label">RISK ALERTS</div>
          <div className="metric-value" style={{ color: 'var(--status-red)' }}>3</div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Requires attention</div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsListView;
