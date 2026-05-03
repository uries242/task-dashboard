import { useState } from 'react';
import TaskList from './components/TaskList/TaskList';
import type { Task, TaskStatus } from './types/index.ts';

const sampleTasks: Task[] = [
  { id: '1', title: 'Set up project', description: 'Initialize the app', status: 'completed', priority: 'low', dueDate: '2026-04-01' },
  { id: '2', title: 'Complete SBA9', description: 'Render tasks from state', status: 'in-progress', priority: 'high', dueDate: '2026-04-30' },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);

  function handleDelete(taskId: string) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  function handleStatusChange(taskId: string, newStatus: TaskStatus) {
    setTasks(tasks.map((task) => task.id === taskId ? { ...task, status: newStatus } : task));
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Task Dashboard</h1>
      <TaskList tasks={tasks} onDelete={handleDelete} onStatusChange={handleStatusChange} />
    </div>
  );
}

export default App;
