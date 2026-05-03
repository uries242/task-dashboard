import { useState } from "react";
import type { TaskFilterProps, TaskStatus } from "../../types/index.ts";

function TaskFilter({ onFilterChange }: TaskFilterProps) {
  const [status, setStatus] = useState<TaskStatus | ''>('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | ''>('');

  function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value as TaskStatus | '';
    setStatus(value);
    onFilterChange({ status: value || undefined, priority: priority || undefined });
  }

  function handlePriorityChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value as 'low' | 'medium' | 'high' | '';
    setPriority(value);
    onFilterChange({ status: status || undefined, priority: value || undefined });
  }

  return (
    <div className="flex gap-4 mb-6 justify-center">
      <div>
        <label className="block text-sm text-gray-600 mb-1">Status</label>
        <select value={status} onChange={handleStatusChange} className="border border-gray-300 rounded px-3 py-2">
          <option value=""> All Statuses </option>
          <option value="pending"> Pending </option>
          <option value="in-progress"> In Progress </option>
          <option value="completed"> Completed </option>
        </select>
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">Priority</label>
        <select value={priority} onChange={handlePriorityChange} className="border border-gray-300 rounded px-3 py-2">
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

    </div>
  );
}
export default TaskFilter
