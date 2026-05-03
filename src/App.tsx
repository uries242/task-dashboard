import { useState } from 'react';
import TaskList from './components/TaskList/TaskList';
import TaskFilter from './components/TaskFilter/TaskFilter.tsx';
import TaskForm from './components/TaskForm/TaskForm.tsx';
import type { Task, TaskStatus } from './types/index.ts';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<{ status?: TaskStatus; priority?: 'low' | 'medium' | 'high' }>({});

  function handleDelete(taskId: string) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  function handleStatusChange(taskId: string, newStatus: TaskStatus) {
    setTasks(tasks.map((task) => task.id === taskId ? { ...task, status: newStatus } : task));
  }

  const filteredTasks = tasks.filter((task) => {
    if (filters.status && task.status !== filters.status) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl text-center font-bold text-gray-800 mb-6">Task Dashboard</h1>
      <TaskForm onAdd={(task) => setTasks([...tasks, task])} />
      <TaskFilter onFilterChange={setFilters} />
      <TaskList tasks={filteredTasks} onDelete={handleDelete} onStatusChange={handleStatusChange} />
    </div>
  );
}

export default App;
