import { Plus } from "lucide-react";
import { useState } from "react";
import type { InputProps } from "../types/tasks";

const Input = ({ tasks, setTasks }: InputProps) => {
  const [inputValue, setInputValue] = useState("");

  const handleAddTask = () => {
    if (inputValue.trim() === "") return;
    setTasks([...tasks, inputValue.trim()]);
    setInputValue("");
  };
  return (
    <div className="flex gap-1 justify-center">
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleAddTask();
          }
        }}
        type="text"
        placeholder="Enter your task"
        className="border border-gray-500 rounded px-4 py-2 outline-none focus:border-blue-500"
      />
      <button
        className="bg-gradient-to-tr from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white px-4 py-2 rounded"
        onClick={handleAddTask}
      >
        <Plus className="cursor-pointer" />
      </button>
    </div>
  );
};

export default Input;
