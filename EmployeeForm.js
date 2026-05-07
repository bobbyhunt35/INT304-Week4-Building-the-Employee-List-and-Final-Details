import React, { useState } from 'react';

function EmployeeForm({ addEmployee }) {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEmployee = {
      name,
      position,
    };

    addEmployee(newEmployee);

    setName('');
    setPosition('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Employee Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Position:</label>
        <input
          type="text"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          required
        />
      </div>

      <button type="submit">Add Employee</button>
    </form>
  );
}

export default EmployeeForm;