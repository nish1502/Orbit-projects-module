import React, { useState } from 'react';
import { X, Rocket } from 'lucide-react';
import { DEPARTMENTS, USERS } from '../data/mockData';

const CreateProjectModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    owner: '',
    startDate: '',
    endDate: '',
    description: '',
    objective: ''
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.department) newErrors.department = 'Dept is required';
    if (!formData.owner) newErrors.owner = 'Owner is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    
    if (formData.startDate && formData.endDate && new Date(formData.endDate) <= new Date(formData.startDate)) {
      newErrors.endDate = 'End date must be after start date';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave(formData);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content card animate-fade-in" onClick={e => e.stopPropagation()} style={{ padding: '32px', maxWidth: '520px' }}>
        <button 
          className="modal-close" 
          onClick={onClose} 
          style={{ position: 'absolute', top: '24px', right: '24px', padding: '6px', borderRadius: '50%', background: '#F8FAFC' }}
        >
          <X size={16} color="#94A3B8" />
        </button>

        <header className="modal-header" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>Create Project</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Define a new enterprise initiative with its owner, scope and timeline.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="modal-form" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="form-group">
            <label>PROJECT NAME</label>
            <input 
              name="name"
              type="text" 
              placeholder="e.g. Project Quantum Leap" 
              className={`input ${errors.name ? 'error' : ''}`}
              style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '6px' }}
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="error-text" style={{ fontSize: '11px', color: 'var(--status-red)', marginTop: '4px' }}>{errors.name}</span>}
          </div>

          <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>DEPARTMENT</label>
              <select 
                name="department"
                className={`input ${errors.department ? 'error' : ''}`}
                style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '6px' }}
                value={formData.department}
                onChange={handleChange}
              >
                <option value="">Select Dept</option>
                {DEPARTMENTS.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>OWNER</label>
              <select 
                name="owner"
                className={`input ${errors.owner ? 'error' : ''}`}
                style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '6px' }}
                value={formData.owner}
                onChange={handleChange}
              >
                <option value="">Assign Owner</option>
                {USERS.map(user => (
                  <option key={user.name} value={user.name}>{user.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>START DATE</label>
              <input 
                name="startDate"
                type="date" 
                className={`input ${errors.startDate ? 'error' : ''}`}
                style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '6px' }}
                value={formData.startDate}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>END DATE</label>
              <input 
                name="endDate"
                type="date" 
                className={`input ${errors.endDate ? 'error' : ''}`}
                style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '6px' }}
                value={formData.endDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>DESCRIPTION</label>
            <textarea 
              name="description"
              placeholder="Brief summary..." 
              className="input textarea"
              style={{ minHeight: '80px', padding: '8px 12px', fontSize: '14px', borderRadius: '6px', resize: 'none' }}
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="modal-footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '20px', marginTop: '8px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 24px', borderRadius: '6px' }}>
              <Rocket size={14} style={{ marginRight: '4px' }} strokeWidth={3} />
              <span>Create Project</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;
