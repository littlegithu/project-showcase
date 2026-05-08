import React from 'react';
import ProjectItem from './ProjectItem';

function ProjectList({ projects }) {
  if (projects.length === 0) {
    return <p className="text-gray-400">No projects match.</p>;
  }

  return (
    <div>
      {projects.map((project) => (
        <ProjectItem key={project.id} project={project} />
      ))}
    </div>
  );
}

export default ProjectList;