import React, { useState } from 'react';

const AdminPanel = ({ onAddSkill }) => {
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = () => {
    if (newSkill.trim() !== '') {
      onAddSkill(newSkill.trim());
      setNewSkill('');
    }
  };

  return (
    <section className="p-6 bg-yellow-100 rounded shadow-md max-w-md mx-auto my-8">
      <h2 className="text-2xl font-semibold mb-4">Admin Panel</h2>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add new skill"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          className="flex-grow border border-gray-300 rounded px-3 py-2"
        />
        <button
          onClick={handleAddSkill}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
        >
          Add
        </button>
      </div>
    </section>
  );
};

export default AdminPanel;
