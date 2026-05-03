import { useState } from 'react';
import type { TaskListProps } from '../../types/index.ts';
import TaskItem from './TaskItem.tsx';

// Component
function TaskList({ tasks, onStatusChange, onDelete }: TaskListProps) {
    const [sortBy, setSortBy] = useState<'title' | 'status' | 'dueDate'>('title');
    const [searchQuery, setSearchQuery] = useState('');

    const sortedTasks = [...tasks].sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        if (sortBy === 'status') return a.status.localeCompare(b.status);
        if (sortBy === 'dueDate') return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        return 0;
    });

    const filteredTasks = sortedTasks.filter(task => task.title.toLowerCase().includes(searchQuery.toLowerCase()));


    // Render the list of tasks
  return (
    <div className="bg-white rounded-xl shadow p-6 max-w-2xl mx-auto">

      <div className="flex gap-2 mb-4">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'title' | 'status' | 'dueDate')}
          className="border border-gray-300 rounded px-3 py-2"
        >
          <option value="title">Sort by Title</option>
          <option value="status">Sort by Status</option>
          <option value="dueDate">Sort by Due Date</option>
        </select>
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 flex-1"
        />
      </div>

      <ul className="space-y-2">
        {filteredTasks.map((task) => (
          <TaskItem
           key={task.id}
           task={task}
           onStatusChange={onStatusChange}
           onDelete={onDelete}
          />
        ))}
      </ul>

    </div>
  );
}


export default TaskList;
