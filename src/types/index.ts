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
}

// Form Data



// Filter options



export type { Task, TaskListProps, User };
