import React, { useState } from 'react';
import type { TaskListProps } from '../../types/index.ts';

// Component 
function TaskList({ tasks, onDelete, onAdd }: TaskListProps) {
    const [ title, setTitle ] = useState('');
    const [ description, setDescription ] = useState('');


    function handleSubmit(event: React.FormEvent ){
        event.preventDefault();
        onAdd({ id: Date.now(), title, description, status: 'pending', dueDate: new Date() });
        setTitle('');
        setDescription('');
    }
    
  
    // Render the list of tasks  
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <textarea
          placeholder="Task description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button type="submit">Add Task</button>

      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong> — {task.status}
            <button onClick={() => onDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
