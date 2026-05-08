import React, { useState } from 'react';
import AddProjectForm from './components/AddProjectForm';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Project 1', description: 'Description of the project' },
    { id: 2, title: 'Project 2', description: 'Description of the project' },
    { id: 3, title: 'Project 3', description: 'Description of the project' },
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  const addProject = (newProject) => {
    setProjects([...projects, newProject]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 flex items-center justify-center p-4">
      <style>
        {`
          .glass-container {
            transition: transform 0.25s ease-in-out, box-shadow 0.25s ease-in-out;
            transform: translateY(0);
          }
          .glass-container:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.15) inset;
          }
          input, textarea {
            transition: all 0.3s ease;
            /* Normal state: blue gradient matching outside */
            background: linear-gradient(135deg, #1e3a8a, #1e1b4b) !important;
            border-color: rgba(255,255,255,0.4) !important;
            color: white !important;
          }
          input:hover, textarea:hover,
          input:focus, textarea:focus {
            /* On hover/focus: brighter blue gradient for contrast */
            background: linear-gradient(135deg, #2563eb, #1e40af) !important;
            border-color: rgba(255,255,255,0.7) !important;
            outline: none;
          }
          input:focus, textarea:focus {
            box-shadow: 0 0 0 2px rgba(59,130,246,0.5);
          }
          button:active {
            transform: scale(0.96);
          }
        `}
      </style>

      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-xl p-6 md:p-8 text-white glass-container">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Personal Project Showcase App
        </h1>

        <AddProjectForm onAddProject={addProject} />
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <ProjectList projects={filteredProjects} />
      </div>
    </div>
  );
}

export default App;