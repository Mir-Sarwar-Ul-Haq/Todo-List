import type { InputProps } from "../types/tasks";

const Footer = ({ tasks, setTasks, message }: InputProps) => {
  const pendingTasks = tasks.length;
  const clearTasks = () => {
    setTasks([]);
  };
  return (
    <div className="flex items-center justify-between mt-2 gap-4">
      <div>
        You have {pendingTasks} {message} tasks
      </div>
      <button
        className="bg-gradient-to-tr from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white px-2 py-1 rounded cursor-pointer"
        onClick={clearTasks}
      >
        Clear all
      </button>
    </div>
  );
};

export default Footer;
