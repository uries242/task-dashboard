export type TaskStatus = 'pending' | 'in-progress' | 'completed';

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

interface TaskListProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;      
  onDelete: (taskId: string) => void;         
}

interface TaskItemProps {
  task: Task;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

interface TaskFilterProps {
  onFilterChange: (filters: {
    status?: TaskStatus;
    priority?: 'low' | 'medium' | 'high';
  }) => void;
}

interface TaskFormProps {
  onAdd: (task: Task) => void;
}

export type { Task, User, TaskListProps, TaskItemProps, TaskFilterProps, TaskFormProps };
