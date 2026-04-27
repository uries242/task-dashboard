import React from 'react';
import type { TaskListProps } from '../../types/index.ts';


function TaskList({ tasks }: TaskListProps) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <strong>{task.title}</strong> — {task.status}
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
