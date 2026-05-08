import React from 'react';

function ProjectItem({ project }) {
  return (
    <div className="border-t border-white/15 py-4 first:border-t-0">
      <h3 className="text-lg font-semibold mb-1">{project.title}</h3>
      <p className="text-gray-300">{project.description}</p>
    </div>
  );
}

export default ProjectItem;