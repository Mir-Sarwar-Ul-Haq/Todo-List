import Footer from "../components/Footer";
import Input from "../components/Input";
import TaskList from "../components/TaskList";
import { useEffect, useState } from "react";

const TodoMain = () => {
  const TASKS_KEY = "tasks";
  const COMPLETED_KEY = "completedTasks";
  const [tasks, setTasks] = useState<string[]>(() => {
    const savedTasks = localStorage.getItem(TASKS_KEY);
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [completedTask, setCompletedTask] = useState<string[]>(() => {
    const savedCompleteTasks = localStorage.getItem(COMPLETED_KEY);
    return savedCompleteTasks ? JSON.parse(savedCompleteTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(completedTask));
  }, [completedTask]);
  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-xl bg-gradient-to-bl from-white via-blue-100 to-blue-200 p-6 shadow-2xl rounded-lg m-5">
        <h1 className="text-xl font-bold bg-gradient-to-l from-cyan-300 via-cyan-500 to-blue-600 bg-clip-text text-transparent pb-4 text-center">
          Todo List
        </h1>
        <div>
          <Input tasks={tasks} setTasks={setTasks} />
          <TaskList
            tasks={tasks}
            setTasks={setTasks}
            setCompletedTask={setCompletedTask}
            completedTask={completedTask}
          />
          <Footer tasks={tasks} setTasks={setTasks} message="pending" />
        </div>
      </div>
    </div>
  );
};

export default TodoMain;
