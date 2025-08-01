import React, { useState } from 'react';

const Skills = ({ skills, onAddSkill }) => {
  const [adding, setAdding] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const handleAddClick = () => {
    setAdding(true);
  };

  const handleInputChange = (e) => {
    setNewSkill(e.target.value);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() !== '') {
      onAddSkill(newSkill.trim());
      setNewSkill('');
      setAdding(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddSkill();
    } else if (e.key === 'Escape') {
      setAdding(false);
      setNewSkill('');
    }
  };

  return (
    <section className="py-12 px-6 bg-gray-50 dark:bg-gray-800 rounded">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-gray-100">Skills</h2>
      <ul className="flex flex-wrap gap-4">
        {skills.map((skill, index) => (
          <li
            key={index}
            className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition"
          >
            {skill}
          </li>
        ))}
        <li>
          {adding ? (
            <input
              type="text"
              value={newSkill}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onBlur={() => setAdding(false)}
              autoFocus
              placeholder="New skill"
              className="border border-gray-300 dark:border-gray-600 rounded px-3 py-1 text-gray-900 dark:text-gray-100"
            />
          ) : (
            <button
              onClick={handleAddClick}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              aria-label="Add skill"
            >
              +
            </button>
          )}
        </li>
      </ul>
    </section>
  );
};

export default Skills;
