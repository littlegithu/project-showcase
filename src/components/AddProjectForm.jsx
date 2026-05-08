import React, { useState } from 'react';

function AddProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    onAddProject({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
    });
    setTitle('');
    setDescription('');
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-3 text-gray-200">Add Project</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 bg-black/50 border border-white/30 rounded-2xl text-white placeholder-gray-400 mb-3 transition-all focus:outline-none"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
          className="w-full p-3 bg-black/50 border border-white/30 rounded-2xl text-white placeholder-gray-400 mb-3 transition-all focus:outline-none"
        />
        <button
          type="submit"
          className="bg-white/15 backdrop-blur-sm text-white px-6 py-2 rounded-full border border-white/30 font-medium transition-all hover:bg-white/30 active:scale-95"
        >
          Add
        </button>
      </form>
    </div>
  );
}

export default AddProjectForm;