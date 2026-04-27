// Task data structure
interface Task {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: Date;
}

// User data structure
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

// Component props
interface TaskListProps {
  tasks: Task[];
  onDelete: (id: number) => void;      // Fn to handle task deletion. Tells TS that this fn takes a number (task id) and returns void (nothing).
  onAdd: (task: Task) => void;         // Fn to handle adding a new task. Tells TS that this fn takes a Task object and returns void (nothing).
}

// Form Data



// Filter options



export type { Task, TaskListProps, User };
