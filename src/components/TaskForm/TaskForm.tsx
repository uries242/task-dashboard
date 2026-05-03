import { useState } from 'react';
import type { TaskFormProps } from '../../types/index.ts';

function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('low');
  const [dueDate, setDueDate] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      status: 'pending',
      dueDate,
    });
    setTitle('');
    setDescription('');
    setPriority('low');
    setDueDate('');
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-4 mb-6 flex gap-2 flex-wrap">
      <input value={title} onChange={(event) => setTitle(event.target.value)}
        placeholder="Task title" className="border border-gray-300 rounded px-3 py-2 flex-1" />
      <input value={description} onChange={(event) => setDescription(event.target.value)}
        placeholder="Description" className="border border-gray-300 rounded px-3 py-2 flex-1" />
      <select value={priority} onChange={(event) => setPriority(event.target.value as 'low' | 'medium' | 'high')}
        className="border border-gray-300 rounded px-3 py-2">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)}
        className="border border-gray-300 rounded px-3 py-2" />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;