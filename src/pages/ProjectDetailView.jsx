import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Plus, 
  Filter, 
  Share2, 
  Settings, 
  Sparkles, 
  CheckCircle2, 
  Video,
  ChevronRight,
  Clock,
  Briefcase
} from 'lucide-react';
import { PROJECTS, TASKS } from '../data/mockData';

const ProjectDetailView = () => {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === parseInt(id)) || PROJECTS[0];
  const [activeTab, setActiveTab] = useState('Ongoing');

  const projectTasks = TASKS[project.id] || [];
  const filteredTasks = projectTasks.filter(task => {
    if (activeTab === 'Ongoing') return task.status === 'ONGOING';
    if (activeTab === 'Completed') return task.status === 'COMPLETED';
    if (activeTab === 'Overdue') return task.status === 'OVERDUE';
    return true;
  });

  return (
    <div className="project-detail animate-fade-in" style={{ display: 'flex', gap: '40px' }}>
      
      {/* LEFT (40% width): Task list panel */}
      <div className="detail-sidebar" style={{ flex: '0 0 40%', background: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 className="section-title">Project Tasks</h3>
          <button className="btn btn-secondary btn-sm" style={{ padding: '4px 8px' }}>
            <Filter size={12} />
          </button>
        </div>

        <div className="detail-tabs" style={{ display: 'flex', background: '#F1F5F9', padding: '4px', borderRadius: '8px', marginBottom: '20px' }}>
          {['Ongoing', 'Completed', 'Overdue'].map(tab => (
            <button 
              key={tab}
              className={`detail-tab ${activeTab === tab ? 'active' : ''}`}
              style={{ 
                flex: 1, 
                padding: '6px 0', 
                fontSize: '12px', 
                fontWeight: '600', 
                borderRadius: '6px',
                background: activeTab === tab ? 'white' : 'transparent',
                color: activeTab === tab ? 'var(--primary-color)' : 'var(--text-secondary)',
                boxShadow: activeTab === tab ? '0 1px 2px rgba(0,0,0,0.05)' : 'none'
              }}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="task-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '600px', overflowY: 'auto' }}>
          {filteredTasks.map(task => (
            <div key={task.id} className="task-item card" style={{ padding: '12px', boxShadow: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="task-check" style={{ width: '18px', height: '18px', border: '2px solid #E2E8F0', borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyCenter: 'center', background: task.status === 'COMPLETED' ? 'var(--status-green)' : 'transparent', borderColor: task.status === 'COMPLETED' ? 'var(--status-green)' : '#E2E8F0' }}>
                {task.status === 'COMPLETED' && <CheckCircle2 size={12} color="white" strokeWidth={3} />}
              </div>
              <div className="task-info" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span className="task-title" style={{ fontSize: '13px', fontWeight: '600' }}>{task.title}</span>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span className={`task-priority ${task.priority.toLowerCase()}`} style={{ fontSize: '10px', fontWeight: '700', padding: '1px 6px', borderRadius: '4px', background: task.priority === 'HIGH' ? '#FEF2F2' : '#F1F5F9', color: task.priority === 'HIGH' ? 'var(--status-red)' : 'var(--text-muted)' }}>
                    {task.priority}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Clock size={10} /> {task.dueDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
          <button className="btn btn-secondary" style={{ borderStyle: 'dashed', justifyContent: 'center', marginTop: '8px' }}>
            <Plus size={14} /> <span>Add New Task</span>
          </button>
        </div>
      </div>

      {/* RIGHT (60% width): Info panel */}
      <div className="detail-main" style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        
        {/* SECTION 1: HEADER */}
        <header className="project-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: '800', borderBottom: 'none' }}>{project.name}</h1>
            <div className="header-meta" style={{ display: 'flex', gap: '12px', fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px' }}>
              <span className="badge badge-neutral">{project.department}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>•</span>
              <span className={`badge ${project.status === 'ACTIVE' ? 'badge-blue' : 'badge-red'}`}>
                {project.status.replace('_', ' ')}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>•</span>
              <span>Lead: <strong>{project.owner.name}</strong></span>
            </div>
          </div>
          <div className="header-actions" style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-secondary">
              <Share2 size={14} /> <span>Share</span>
            </button>
            <button className="btn btn-primary">
              <span>Manage Project</span>
            </button>
          </div>
        </header>

        {/* SECTION 2: EXECUTION METRICS (HORIZONTAL CARDS) */}
        <section className="metrics-section">
          <h3 className="section-title">Execution Health</h3>
          <div className="metric-grid" style={{ marginTop: '12px' }}>
            <div className="metric-card card">
              <div className="metric-label">COMPLETION %</div>
              <div className="metric-value">{project.completion_rate}%</div>
            </div>
            <div className="metric-card card">
              <div className="metric-label">BLOCKED TASKS</div>
              <div className="metric-value" style={{ color: project.blocked_tasks > 0 ? 'var(--status-red)' : 'inherit' }}>
                {project.blocked_tasks}
              </div>
            </div>
            <div className="metric-card card">
              <div className="metric-label">SPILLOVER TASKS</div>
              <div className="metric-value" style={{ color: project.spillover_tasks > 0 ? 'var(--status-red)' : 'inherit' }}>
                {project.spillover_tasks}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: DESCRIPTION */}
        <section className="description-section">
          <h3 className="section-title">Project Scope</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', marginTop: '12px' }}>
            {project.description}
          </p>
        </section>

        {/* SECTION 4: OBJECTIVES */}
        <section className="objectives-section">
          <h3 className="section-title">Key Objectives</h3>
          <div className="objective-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
            {project.goals.map(goal => (
              <div key={goal.id} className="objective-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '16px', height: '16px', border: '2px solid #E2E8F0', borderRadius: '4px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: goal.completed ? 'var(--primary-color)' : 'transparent', borderColor: goal.completed ? 'var(--primary-color)' : '#E2E8F0' }}>
                  {goal.completed && <CheckCircle2 size={10} color="white" />}
                </div>
                <span style={{ fontSize: '14px', color: goal.completed ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: goal.completed ? 'line-through' : 'none' }}>
                  {goal.text}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: AI CARD */}
        <section className="ai-section">
          <div className="ai-card">
            <h4 className="ai-title">AI Task Optimization Available</h4>
            <div className="ai-actions">
              <button className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '6px 12px' }}>Break into milestones</button>
              <button className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '6px 12px' }}>Estimate timeline</button>
              <button className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '6px 12px' }}>Identify risks</button>
            </div>
          </div>
        </section>

        {/* SECTION 6: LINKED MEETINGS */}
        <section className="meetings-section">
          <h3 className="section-title">Linked Meetings</h3>
          <div className="meeting-list" style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
            {project.meetings.length > 0 ? project.meetings.map(meeting => (
              <div key={meeting.id} className="meeting-card card" style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: 'none' }}>
                <div style={{ width: '32px', height: '32px', background: '#F1F5F9', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                  <Video size={16} />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '13px', fontWeight: '700' }}>{meeting.title}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{meeting.time}</span>
                </div>
                <ChevronRight size={14} color="var(--text-muted)" />
              </div>
            )) : (
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>No meetings scheduled.</p>
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ProjectDetailView;
