import { create } from "zustand";
import type { TaskStore } from "../types/TaskStore";

export const useTasksStore = create<TaskStore>((set) => ({
  tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
  completedTasks: JSON.parse(localStorage.getItem("completedTasks") || "[]"),

  addTask: (task) =>
    set((state) => {
      const updatedTasks = [...state.tasks, task];
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return { tasks: updatedTasks };
    }),

  removeTask: (index) =>
    set((state) => {
      const updatedTasks = state.tasks.filter((_, i) => i !== index);
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return { tasks: updatedTasks };
    }),

  checkTask: (index) =>
    set((state) => {
      const task = state.tasks[index];
      const tasks = state.tasks.filter((_, i) => i !== index);
      const completedTasks = [...state.completedTasks, task];
      localStorage.setItem("tasks", JSON.stringify(tasks));
      localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
      return {
        tasks,
        completedTasks,
      };
    }),

  removeCompletedTask: (index) =>
    set((state) => {
      const updatedTasks = state.completedTasks.filter((_, i) => i !== index);
      localStorage.setItem("completedTasks", JSON.stringify(updatedTasks));
      return { completedTasks: updatedTasks };
    }),

  removeAllTasks: () =>
    set(() => {
      localStorage.removeItem("tasks");
      return { tasks: [] };
    }),

  removeAllCompletedTasks: () =>
    set(() => {
      localStorage.removeItem("completedTasks");
      return { completedTasks: [] };
    }),
}));
