import TaskList from './components/TaskList/TaskList';
import type { Task } from './types/index.ts';

const sampleTasks: Task[] = [
  { id: 1, title: 'Set up project', description: 'Initialize the app', status: 'completed', dueDate: new Date('2026-04-01') },
  { id: 2, title: 'Complete SBA9', description: 'Render tasks from state', status: 'in-progress', dueDate: new Date('2026-04-30') },
];

function App() {
  return (
    <>
      <h1>Task Dashboard</h1>
      <TaskList tasks={sampleTasks} />
    </>
  );
}

export default App;
