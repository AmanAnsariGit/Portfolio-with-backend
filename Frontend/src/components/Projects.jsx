import React, { useState } from 'react';

const Projects = ({ projects = [], onAddProject }) => {
  const [adding, setAdding] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectUrl, setNewProjectUrl] = useState('');

  const handleAddClick = () => {
    setAdding(true);
  };

  const handleNameChange = (e) => {
    setNewProjectName(e.target.value);
  };

  const handleUrlChange = (e) => {
    setNewProjectUrl(e.target.value);
  };

  const handleAddProject = () => {
    if (newProjectName.trim() !== '' && newProjectUrl.trim() !== '') {
      onAddProject({ name: newProjectName.trim(), url: newProjectUrl.trim() });
      setNewProjectName('');
      setNewProjectUrl('');
      setAdding(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddProject();
    } else if (e.key === 'Escape') {
      setAdding(false);
      setNewProjectName('');
      setNewProjectUrl('');
    }
  };

  return (
    <section className="py-12 px-6 bg-white dark:bg-gray-800 rounded">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-gray-100">Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border rounded p-4 shadow hover:shadow-lg transition bg-gray-50 dark:bg-gray-700"
          >
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-bold mb-2 text-blue-600 hover:underline block"
            >
              {project.name}
            </a>
          </div>
        ))}
        <div>
          {adding ? (
            <>
              <input
                type="text"
                value={newProjectName}
                onChange={handleNameChange}
                placeholder="Project name"
                className="border border-gray-300 dark:border-gray-600 rounded px-3 py-1 text-gray-900 dark:text-gray-100 w-full mb-2"
                autoFocus
              />
              <input
                type="url"
                value={newProjectUrl}
                onChange={handleUrlChange}
                placeholder="Project URL"
                className="border border-gray-300 dark:border-gray-600 rounded px-3 py-1 text-gray-900 dark:text-gray-100 w-full mb-2"
                onKeyDown={handleKeyDown}
              />
            </>
          ) : (
            <button
              onClick={handleAddClick}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              aria-label="Add project"
            >
              +
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
