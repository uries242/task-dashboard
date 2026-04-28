import { useState } from 'react';
import TaskList from './components/TaskList/TaskList';
import type { Task } from './types/index.ts';

const sampleTasks: Task[] = [
  { id: 1, title: 'Set up project', description: 'Initialize the app', status: 'completed', dueDate: new Date('2026-04-01') },
  { id: 2, title: 'Complete SBA9', description: 'Render tasks from state', status: 'in-progress', dueDate: new Date('2026-04-30') },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  
  // Add task function
  function addTask(newTask: Task) {
  setTasks([...tasks, newTask]);
  }

  // Delete task function
  function handleDelete(id: number) {
  setTasks(tasks.filter((task) => task.id !== id));
  }

function handleStatusUpdate(id: number, newStatus: Task['status']) {
  setTasks(tasks.map((task) => task.id === id ? { ...task, status: newStatus } : task));
}
  
  return (
    <>
      <h1>Task Dashboard</h1>
<TaskList tasks={tasks} onDelete={handleDelete} onAdd={addTask} onStatusUpdate={handleStatusUpdate} />
    </>
  );
}

export default App;
