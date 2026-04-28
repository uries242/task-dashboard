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
  onDelete: (id: number) => void;      
  onAdd: (task: Task) => void;         
  onStatusUpdate: (id: number, status: Task['status']) => void; 
}



// Form Data



// Filter options



export type { Task, TaskListProps, User };
