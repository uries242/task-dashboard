import React, { useState } from 'react';
import type { Task, TaskListProps } from '../../types/index.ts';

// Component 
function TaskList({ tasks, onDelete, onAdd, onStatusUpdate }: TaskListProps) {
    const [ title, setTitle ] = useState('');
    const [ description, setDescription ] = useState('');
    const [sortBy, setSortBy] = useState<'title' | 'status' | 'dueDate'>('title');


    function handleSubmit(event: React.FormEvent ){
        event.preventDefault();
        onAdd({ id: Date.now(), title, description, status: 'pending', dueDate: new Date() });
        setTitle('');
        setDescription('');
    }

    const sortedTasks = [...tasks].sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        if (sortBy === 'status') return a.status.localeCompare(b.status);
        if (sortBy === 'dueDate') return a.dueDate.getTime() - b.dueDate.getTime();
        return 0;
    });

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

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'title' | 'status' | 'dueDate')}>
        <option value="title">Sort by Title</option>
        <option value="status">Sort by Status</option>
        <option value="dueDate">Sort by Due Date</option>
      </select>

      <ul>
        {sortedTasks.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong>
            <select
                value={task.status}
                onChange={(event) => onStatusUpdate(task.id, event.target.value as Task['status'])}
            >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
             </select>
            <button onClick={() => onDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
