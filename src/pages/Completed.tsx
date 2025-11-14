import CompleteTaskList from "../components/CompleteTaskList";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";
const Completed = () => {
  const COMPLETED_KEY = "completedTasks";
  const [completeTasks, setCompletedTasks] = useState<string[]>(() => {
    const savedCompleteTasks = localStorage.getItem(COMPLETED_KEY);
    return savedCompleteTasks ? JSON.parse(savedCompleteTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(completeTasks));
  }, [completeTasks]);
  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-xl bg-gradient-to-bl from-white via-blue-100 to-blue-200 p-6 shadow-2xl rounded-lg m-5">
        <h1 className="text-xl font-bold bg-gradient-to-l from-cyan-300 via-cyan-500 to-blue-600 bg-clip-text text-transparent pb-4 text-center">
          Completed Tasks
        </h1>
        <div>
          <CompleteTaskList
            completedTasks={completeTasks}
            setCompletedTasks={setCompletedTasks}
          />
          <Footer
            message="completed"
            tasks={completeTasks}
            setTasks={setCompletedTasks}
          />
        </div>
      </div>
    </div>
  );
};

export default Completed;
