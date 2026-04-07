import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ProjectsListView from './pages/ProjectsListView';
import ProjectDetailView from './pages/ProjectDetailView';
import CreateProjectModal from './components/CreateProjectModal';
import { PROJECTS as initialProjects, USERS } from './data/mockData';

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreateProject = (newProjectData) => {
    const owner = USERS.find(u => u.name === newProjectData.owner) || USERS[0];
    const newProject = {
      id: projects.length + 1,
      name: newProjectData.name,
      description: newProjectData.description || 'No description provided.',
      department: newProjectData.department,
      status: 'ACTIVE',
      owner: owner,
      progress: 0,
      taskCount: 0,
      overdueCount: 0,
      startDate: newProjectData.startDate || new Date().toISOString().split('T')[0],
      endDate: newProjectData.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastUpdated: 'Just now',
      objective: newProjectData.objective || 'Not set',
      completion_rate: 0,
      blocked_tasks: 0,
      spillover_tasks: 0,
      goals: [],
      meetings: [],
      members: [{ name: owner.name, role: 'Manager', department: newProjectData.department }],
      documents: []
    };
    setProjects([newProject, ...projects]);
  };

  return (
    <Router>
      <div className="app-container">
        <Sidebar onCreateProject={() => setIsModalOpen(true)} />
        
        <main className="main-content">
          <Navbar />
          
          <div className="content-wrapper">
            <Routes>
              <Route path="/" element={<Navigate to="/projects" replace />} />
              <Route 
                path="/projects" 
                element={
                  <ProjectsListView 
                    projects={projects} 
                    onCreateProject={() => setIsModalOpen(true)} 
                  />
                } 
              />
              <Route path="/projects/:id" element={<ProjectDetailView projects={projects} />} />
              <Route path="*" element={<div className="p-8">Page Not Found</div>} />
            </Routes>
          </div>
        </main>

        <CreateProjectModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
          onSave={handleCreateProject}
        />
      </div>

    </Router>
  );
}

export default App;
