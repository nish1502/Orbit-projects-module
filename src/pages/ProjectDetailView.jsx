import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  Briefcase,
  UserPlus,
  Trash2,
  FileText,
  Upload,
  Eye,
  X
} from 'lucide-react';
import { PROJECTS, TASKS, USERS, DEPARTMENTS } from '../data/mockData';

const ProjectDetailView = ({ projects: propProjects }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Ongoing');
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);

  // Use local state if we want to simulate CRUD properly, but for now we follow the "projects" from props
  const projects = propProjects || PROJECTS;
  const project = projects.find(p => p.id === parseInt(id)) || projects[0];

  const projectTasks = TASKS[project.id] || [];
  const filteredTasks = projectTasks.filter(task => {
    if (activeTab === 'Ongoing') return task.status === 'ONGOING';
    if (activeTab === 'Completed') return task.status === 'COMPLETED';
    if (activeTab === 'Overdue') return task.status === 'OVERDUE';
    return true;
  });

  const getDayDiff = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDayDiff(project.endDate);
  const timelineStatus = daysLeft < 0 ? 'Delayed' : (daysLeft <= 3 ? 'At Risk' : 'On Track');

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
              style={{ flex: 1, padding: '6px 0', fontSize: '12px', fontWeight: '600', borderRadius: '6px', background: activeTab === tab ? 'white' : 'transparent', color: activeTab === tab ? 'var(--primary-color)' : 'var(--text-secondary)', boxShadow: activeTab === tab ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' }}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="task-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '600px', overflowY: 'auto' }}>
          {filteredTasks.length > 0 ? filteredTasks.map(task => (
            <div key={task.id} className="task-item card" style={{ padding: '12px', boxShadow: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="task-check" style={{ width: '18px', height: '18px', border: '2px solid #E2E8F0', borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: task.status === 'COMPLETED' ? 'var(--status-green)' : 'transparent', borderColor: task.status === 'COMPLETED' ? 'var(--status-green)' : '#E2E8F0' }}>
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
          )) : (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', fontSize: '13px' }}>No tasks in this category.</div>
          )}
          <button className="btn btn-secondary" style={{ borderStyle: 'dashed', justifyContent: 'center', marginTop: '8px' }}>
            <Plus size={14} /> <span>Add New Task</span>
          </button>
        </div>
      </div>

      {/* RIGHT (60% width): Info panel */}
      <div className="detail-main" style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        
        {/* SECTION 1: HEADER */}
        <header className="project-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
               <h1 style={{ fontSize: '32px', fontWeight: '800' }}>{project.name}</h1>
               {daysLeft < 0 && project.progress < 100 && <span className="badge badge-red">Delayed</span>}
               {daysLeft >= 0 && daysLeft <= 3 && project.progress < 100 && <span className="badge badge-red" style={{ background: '#FEF3C7', color: '#D97706' }}>At Risk</span>}
            </div>
            <div className="header-meta" style={{ display: 'flex', gap: '12px', fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px', alignItems: 'center' }}>
              <span className="badge badge-neutral">{project.department}</span>
              <span>•</span>
              <span className={`badge ${project.status === 'ACTIVE' ? 'badge-blue' : project.status === 'COMPLETED' ? 'badge-green' : 'badge-red'}`}>
                {project.status.replace('_', ' ')}
              </span>
              <span>•</span>
              <span>Lead: <strong>{project.owner.name}</strong></span>
              <span>•</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)' }}>
                <Clock size={14} />
                <span>{project.startDate} — {project.endDate}</span>
                <span style={{ marginLeft: '4px', borderLeft: '1px solid var(--border-color)', paddingLeft: '8px', fontWeight: '700', color: daysLeft < 0 ? 'var(--status-red)' : 'var(--primary-color)' }}>
                  {daysLeft < 0 ? 'Passed' : `${daysLeft} days remaining`}
                </span>
              </div>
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

        {/* SECTION 2: EXECUTION HEALTH (4 CARDS) */}
        <section className="metrics-section">
          <h3 className="section-title">Execution Health</h3>
          <div className="metric-grid" style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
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
            <div className="metric-card card">
              <div className="metric-label">TIMELINE STATUS</div>
              <div className="metric-value" style={{ color: timelineStatus === 'On Track' ? 'var(--status-green)' : (timelineStatus === 'Delayed' ? 'var(--status-red)' : '#D97706'), fontSize: '18px', paddingTop: '6px' }}>
                {timelineStatus}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3/4/5/6: Project Info Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <section className="description-section">
            <h3 className="section-title">Project Scope</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', marginTop: '12px' }}>
              {project.description}
            </p>
          </section>

          <section className="ai-section">
            <div className="ai-card" style={{ background: '#EEF2FF', border: '1px solid #E0E7FF' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Sparkles size={16} color="var(--primary-color)" />
                <h4 className="ai-title" style={{ margin: 0 }}>AI Task Optimization Available</h4>
              </div>
              <div className="ai-actions">
                <button className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '6px 12px' }}>Break into milestones</button>
                <button className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '6px 12px' }}>Estimate timeline</button>
                <button className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '6px 12px' }}>Identify risks</button>
              </div>
            </div>
          </section>

          {/* NEW SECTION: PROJECT TEAM */}
          <section className="team-section">
            <div className="section-header">
              <h3 className="section-title">Project Team</h3>
              <button className="btn btn-secondary btn-sm" onClick={() => setIsMemberModalOpen(true)}>
                <Plus size={14} /> <span>Add Member</span>
              </button>
            </div>
            <div className="team-list card" style={{ marginTop: '12px', padding: '0', boxShadow: 'none' }}>
              {project.members && project.members.length > 0 ? project.members.map((member, idx) => (
                <div key={idx} className="team-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: idx === project.members.length - 1 ? 'none' : '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700' }}>{member.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{member.role}</span>
                    </div>
                    <span className="badge badge-neutral" style={{ height: 'fit-content' }}>{member.department}</span>
                  </div>
                  <button className="icon-btn text-muted" style={{ padding: '6px' }} title="Remove member">
                    <X size={14} color="var(--text-muted)" />
                  </button>
                </div>
              )) : (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>No team members assigned.</div>
              )}
            </div>
          </section>

          {/* NEW SECTION: PROJECT DOCUMENTS */}
          <section className="documents-section">
            <div className="section-header">
              <h3 className="section-title">Project Documents</h3>
              <button className="btn btn-secondary btn-sm" onClick={() => setIsDocModalOpen(true)}>
                <Upload size={14} /> <span>Upload Document</span>
              </button>
            </div>
            <div className="documents-list card" style={{ marginTop: '12px', padding: '0', boxShadow: 'none' }}>
              <div className="doc-header" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr 1fr', padding: '10px 20px', background: '#F8FAFC', borderBottom: '1px solid var(--border-color)', borderRadius: '12px 12px 0 0', fontSize: '10px', fontWeight: '800', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                <span>NAME</span>
                <span>TYPE</span>
                <span>UPLOADED BY</span>
                <span>DATE</span>
                <span style={{ textAlign: 'right' }}>ACTIONS</span>
              </div>
              {project.documents && project.documents.length > 0 ? project.documents.map((doc, idx) => (
                <div key={doc.id} className="doc-row" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr 1fr', padding: '14px 20px', borderBottom: idx === project.documents.length - 1 ? 'none' : '1px solid var(--border-color)', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px', fontWeight: '600' }}>{doc.name}</span>
                  <span className="badge badge-neutral" style={{ width: 'fit-content' }}>{doc.type}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{doc.uploadedBy}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{doc.date}</span>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <button className="icon-btn" title="View"><Eye size={14} color="var(--primary-color)" /></button>
                    <button className="icon-btn" title="Delete"><Trash2 size={14} color="var(--status-red)" /></button>
                  </div>
                </div>
              )) : (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>No documents uploaded.</div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* MEMBER LIST MODAL */}
      {isMemberModalOpen && (
        <div className="modal-overlay" onClick={() => setIsMemberModalOpen(false)}>
          <div className="modal-content card" onClick={e => e.stopPropagation()} style={{ maxWidth: '440px' }}>
            <div className="modal-header">
              <h2 style={{ fontSize: '18px', fontWeight: '800' }}>Add Team Member</h2>
            </div>
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>SELECT USER</label>
                <select className="input">
                  <option value="">Select a user...</option>
                  {USERS.map(u => <option key={u.name} value={u.name}>{u.name} ({u.department})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>ROLE</label>
                <select className="input">
                  <option value="Contributor">Contributor</option>
                  <option value="Manager">Manager</option>
                </select>
              </div>
            </div>
            <div className="modal-footer" style={{ marginTop: '32px' }}>
              <button className="btn btn-secondary" onClick={() => setIsMemberModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setIsMemberModalOpen(false)}>Add Member</button>
            </div>
          </div>
        </div>
      )}

      {/* DOC MODAL */}
      {isDocModalOpen && (
        <div className="modal-overlay" onClick={() => setIsDocModalOpen(false)}>
          <div className="modal-content card" onClick={e => e.stopPropagation()} style={{ maxWidth: '440px' }}>
            <div className="modal-header">
              <h2 style={{ fontSize: '18px', fontWeight: '800' }}>Upload Document</h2>
            </div>
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>DOCUMENT NAME</label>
                <input type="text" className="input" placeholder="e.g. Project Specs" />
              </div>
              <div className="form-group">
                <label>FILE</label>
                <div style={{ border: '2px dashed var(--border-color)', borderRadius: '8px', padding: '32px', textAlign: 'center', cursor: 'pointer' }}>
                   <Upload size={24} color="var(--text-muted)" style={{ marginBottom: '8px' }} />
                   <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Click or drag to upload</div>
                </div>
              </div>
            </div>
            <div className="modal-footer" style={{ marginTop: '32px' }}>
              <button className="btn btn-secondary" onClick={() => setIsDocModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setIsDocModalOpen(false)}>Upload</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProjectDetailView;
