import { CircleCheck, Trash2 } from "lucide-react";
import type { InputProps } from "../types/tasks";

const TaskList = ({
  tasks,
  setTasks,
  completedTask,
  setCompletedTask,
}: InputProps) => {
  const handleCompleteTask = (index: number) => {
    const taskToComplete = tasks[index]
    setCompletedTask?.([...(completedTask || []), taskToComplete]);
    setTasks(tasks.filter((_, i) => i !== index));
  };
  const handleDeleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  return (
    <div>
      <ul>
        {tasks.map((task, index) => (
          <li
            key={index}
            className="bg-blue-100 rounded my-2 w-full shadow-5xl"
          >
            <div className="flex items-center justify-between p-2">
              <div>{task}</div>
              <div className="flex gap-2 items-center">
                <button onClick={() => handleCompleteTask(index)}>
                  <CircleCheck className="text-gray-500 cursor-pointer hover:text-green-400" />
                </button>
                <button onClick={() => handleDeleteTask(index)}>
                  <Trash2 className="text-gray-500 cursor-pointer hover:text-red-600" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
