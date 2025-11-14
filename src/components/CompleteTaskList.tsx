import { Trash2 } from "lucide-react";

import type { InputCompletedProps } from "../types/tasks";
const CompleteTaskList = ({
  completedTasks,
  setCompletedTasks,
}: InputCompletedProps) => {
  const handleDeleteTask = (index: number) => {
    const updatedTasks = completedTasks.filter((_, i) => i !== index);
    setCompletedTasks(updatedTasks);
  };

  return (
    <div>
      <ul>
        {completedTasks.map((task, index) => (
          <li
            key={index}
            className="bg-blue-100 rounded my-2 w-full shadow-5xl"
          >
            <div className="flex items-center justify-between p-2">
              <div>{task}</div>
              <div className="flex items-center">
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

export default CompleteTaskList;
