import React from 'react';

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-3 text-gray-200">Search Projects</h2>
      <input
        type="text"
        placeholder="Search by title..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full p-3 bg-black/50 border border-white/30 rounded-2xl text-white placeholder-gray-400 transition-all focus:outline-none"
      />
    </div>
  );
}

export default SearchBar;