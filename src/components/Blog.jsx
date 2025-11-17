import React, { useState } from 'react';
import { Github, Folder, Users, CheckCircle, Zap, Layers, BarChart2 } from 'lucide-react';

// --- Mock Data for Projects ---
const mockProjects = [
  {
    id: 'proj-1',
    title: 'Nebula AI Dashboard',
    description: 'A cutting-edge analytics platform for visualizing complex AI model performance and data pipelines.',
    status: 'In Progress',
    progress: 75,
    tags: ['React', 'D3.js', 'Node.js', 'Python'],
    team: [
      { id: 't1', avatar: 'https://placehold.co/40x40/6366f1/white?text=A' },
      { id: 't2', avatar: 'https://placehold.co/40x40/ec4899/white?text=B' },
      { id: 't3', avatar: 'https://placehold.co/40x40/10b981/white?text=C' },
    ],
    githubUrl: '#',
  },
  {
    id: 'proj-2',
    title: 'E-commerce Mobile App',
    description: 'A cross-platform mobile shopping experience built with React Native, focused on performance and UX.',
    status: 'Completed',
    progress: 100,
    tags: ['React Native', 'Firebase', 'Stripe'],
    team: [
      { id: 't1', avatar: 'https://placehold.co/40x40/f59e0b/white?text=D' },
      { id: 't2', avatar: 'https://placehold.co/40x40/06b6d4/white?text=E' },
    ],
    githubUrl: '#',
  },
  {
    id: 'proj-3',
    title: 'Project Phoenix',
    description: 'Internal tooling for managing CI/CD pipelines and automating deployment workflows across services.',
    status: 'In Progress',
    progress: 40,
    tags: ['Go', 'Docker', 'Kubernetes', 'GCP'],
    team: [
      { id: 't1', avatar: 'https://placehold.co/40x40/ef4444/white?text=F' },
      { id: 't2', avatar: 'https://placehold.co/40x40/22c55e/white?text=G' },
      { id: 't3', avatar: 'https://placehold.co/40x40/3b82f6/white?text=H' },
      { id: 't4', avatar: 'https://placehold.co/40x40/8b5cf6/white?text=I' },
    ],
    githubUrl: '#',
  },
  {
    id: 'proj-4',
    title: 'Quantum Blog Engine',
    description: 'A high-performance, static-site generator (SSG) for developers, featuring markdown and a plugin architecture.',
    status: 'In Review',
    progress: 90,
    tags: ['Rust', 'WebAssembly', 'Next.js'],
    team: [
      { id: 't1', avatar: 'https://placehold.co/40x40/d946ef/white?text=J' },
    ],
    githubUrl: '#',
  },
  {
    id: 'proj-5',
    title: 'FintechConnect API',
    description: 'A secure and scalable banking API for third-party integrations, built on a microservices architecture.',
    status: 'In Progress',
    progress: 60,
    tags: ['Java', 'Spring Boot', 'Kafka', 'AWS'],
    team: [
      { id: 't1', avatar: 'https://placehold.co/40x40/10b981/white?text=K' },
      { id: 't2', avatar: 'https://placehold.co/40x40/f59e0b/white?text=L' },
    ],
    githubUrl: '#',
  },
  {
    id: 'proj-6',
    title: 'Project Eden',
    description: 'A 3D rendering engine for web-based AR experiences using Three.js and WebGL.',
    status: 'Planning',
    progress: 15,
    tags: ['Three.js', 'TypeScript', 'Vite'],
    team: [
      { id: 't1', avatar: 'https://placehold.co/40x40/6366f1/white?text=M' },
      { id: 't2', avatar: 'https://placehold.co/40x40/ec4899/white?text=N' },
    ],
    githubUrl: '#',
  },
];

// --- CSS Styles Component ---
const ProjectStyles = () => (
  <style>{`
    /* --- Global & App Layout --- */
    .projects-app-container {
      height: 100vh;
      width: 100vw;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background-color: #1a202c; /* Dark background */
      color: #e2e8f0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      margin: 0;
    }

    /* --- Header --- */
    .projects-header {
      flex-shrink: 0;
      background-color: #2d3748; /* Slightly lighter dark */
      border-bottom: 1px solid #4a5568;
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    
    .header-title {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 1.5rem;
      font-weight: 700;
      color: #ffffff;
    }
    
    .header-title-icon {
      color: #6366f1; /* Indigo accent */
    }
    
    .header-nav {
      display: flex;
      gap: 1.5rem;
    }
    
    .header-nav-link {
      color: #cbd5e0;
      font-weight: 500;
      text-decoration: none;
      transition: color 0.2s;
    }
    
    .header-nav-link:hover {
      color: #6366f1;
    }

    /* --- Main Content Grid --- */
    .projects-main-content {
      flex: 1 1 0%;
      overflow-y: auto; /* Allow this section to scroll, not the page */
      padding: 2rem;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 1.5rem;
    }

    /* --- Project Card --- */
    .project-card {
      background-color: #2d3748;
      border-radius: 0.75rem;
      border: 1px solid #4a5568;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      transition: all 0.3s ease-in-out;
    }
    
    .project-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.2), 0 4px 6px -2px rgba(99, 102, 241, 0.1);
      border-color: #6366f1;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .card-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .card-title-icon {
      color: #6366f1;
    }
    
    .card-github-link {
      color: #cbd5e0;
      transition: color 0.2s;
    }
    
    .card-github-link:hover {
      color: #6366f1;
    }
    
    .card-description {
      font-size: 0.875rem;
      color: #a0aec0;
      line-height: 1.5;
      flex-grow: 1; /* Makes description fill space */
    }

    /* Tech Tags */
    .card-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    
    .card-tag {
      font-size: 0.75rem;
      font-weight: 500;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
    }
    
    /* Dynamic tag colors */
    .card-tag[data-tag="React"],
    .card-tag[data-tag="React Native"],
    .card-tag[data-tag="Next.js"] {
      background-color: #06b6d4; color: #ffffff;
    }
    .card-tag[data-tag="Node.js"],
    .card-tag[data-tag="Go"],
    .card-tag[data-tag="Python"] {
      background-color: #10b981; color: #ffffff;
    }
    .card-tag[data-tag="D3.js"],
    .card-tag[data-tag="Three.js"] {
      background-color: #f59e0b; color: #1f2937;
    }
    .card-tag[data-tag="Firebase"],
    .card-tag[data-tag="GCP"],
    .card-tag[data-tag="AWS"] {
      background-color: #ef4444; color: #ffffff;
    }
    .card-tag[data-tag="Docker"],
    .card-tag[data-tag="Kubernetes"] {
      background-color: #3b82f6; color: #ffffff;
    }
    .card-tag[data-tag="Rust"],
    .card-tag[data-tag="Java"] {
      background-color: #ec4899; color: #ffffff;
    }
    .card-tag {
      background-color: #4a5568; color: #e2e8f0;
    }

    /* Team & Progress Section */
    .card-footer {
      border-top: 1px solid #4a5568;
      padding-top: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .card-team-progress {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .card-team-avatars {
      display: flex;
    }
    
    .card-team-avatar {
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      border: 2px solid #2d3748;
      object-fit: cover;
    }
    
    .card-team-avatar:not(:first-child) {
      margin-left: -0.5rem;
    }

    .card-status {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      font-weight: 500;
    }
    
    .card-status-icon {
      width: 1rem;
      height: 1rem;
    }
    
    .card-status[data-status="Completed"] { color: #10b981; }
    .card-status[data-status="In Progress"] { color: #3b82f6; }
    .card-status[data-status="In Review"] { color: #f59e0b; }
    .card-status[data-status="Planning"] { color: #a0aec0; }
    

    /* Progress Bar */
    .progress-bar-container {
      width: 100%;
      background-color: #4a5568;
      border-radius: 9999px;
      height: 0.5rem;
    }
    
    .progress-bar-filler {
      height: 100%;
      border-radius: 9999px;
      background: linear-gradient(to right, #4f46e5, #ec4899);
      transition: width 0.5s ease-out;
    }
    
  `}</style>
);

// --- Sub-Components ---

// 1. Header
const ProjectHeader = () => (
  <header className="projects-header">
    <div className="header-title">
      <Layers className="header-title-icon" />
      <span>My Project Dashboard</span>
    </div>
    <nav className="header-nav">
      <a href="#" className="header-nav-link">Dashboard</a>
      <a href="#" className="header-nav-link">Tasks</a>
      <a href="#" className="header-nav-link">Teams</a>
      <a href="#" className="header-nav-link">Settings</a>
    </nav>
  </header>
);

// 2. Project Card
const ProjectCard = ({ project }) => {
  
  // Helper to get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <CheckCircle className="card-status-icon" />;
      case 'In Progress': return <Zap className="card-status-icon" />;
      case 'In Review': return <BarChart2 className="card-status-icon" />;
      case 'Planning': return <Folder className="card-status-icon" />;
      default: return <Folder className="card-status-icon" />;
    }
  };

  return (
    <div className="project-card">
      <div className="card-header">
        <h3 className="card-title">
          <Folder className="card-title-icon" />
          {project.title}
        </h3>
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="card-github-link">
          <Github size={20} />
        </a>
      </div>
      
      <p className="card-description">{project.description}</p>
      
      <div className="card-tags">
        {project.tags.map(tag => (
          <span key={tag} className="card-tag" data-tag={tag}>
            {tag}
          </span>
        ))}
      </div>
      
      <div className="card-footer">
        <div className="card-team-progress">
          <div className="card-team-avatars">
            {project.team.map(member => (
              <img
                key={member.id}
                src={member.avatar}
                alt="Team member"
                className="card-team-avatar"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = 'https://placehold.co/40x40/ef4444/white?text=?';
                }}
              />
            ))}
          </div>
          <span className="card-status" data-status={project.status}>
            {getStatusIcon(project.status)}
            {project.status}
          </span>
        </div>
        
        <div className="progress-bar-container">
          <div 
            className="progress-bar-filler" 
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

// 3. Main Project Grid
const ProjectGrid = ({ projects }) => (
  <main className="projects-main-content">
    <div className="projects-grid">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </main>
);

// --- Main App Component ---
export default function App() {
  return (
    <div className="projects-app-container">
      {/* Inject styles */}
      <ProjectStyles />
      
      {/* 1. Header */}
      <ProjectHeader />
      
      {/* 2. Main Content (Scrollable) */}
      <ProjectGrid projects={mockProjects} />
      
      {/* No footer to maximize content space, but you could add one here */}
    </div>
  );
}