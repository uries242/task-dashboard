import type { TaskItemProps } from "../../types/index.ts"

function TaskItem ({ task, onStatusChange, onDelete }: TaskItemProps) {

    return(
        <li className="flex  items-center  justify-between  bg-gray-50  rounded-lg px-4 py-3">
            <strong className="flex-1"> {task.title} </strong>
            <select
                value={task.status}
                onChange={(e) => onStatusChange(task.id, e.target.value as 'pending' | 'in-progress' | 'completed')}
                className="border border-gray-300 rounded px-2 py-1 mx-2 text-sm"            
            >
                <option value="pending"> Pending </option>
                <option value="in-progress"> In Progress </option>
                <option value="completed"> Completed </option>
            </select>

            <button
                onClick={()=> onDelete(task.id)}
                className="bg-red-500  text-white  px-3  py-1  rounded  text-sm  hover:bg-red-600"
            >Delete
            </button>
        </li>
    );
}

export default TaskItem;


