export type TaskStore = {
  tasks: string[];
  completedTasks: string[];
  addTask: (task: string) => void;
  removeTask: (index: number) => void;
  checkTask: (index: number) => void;
  removeCompletedTask: (index: number) => void;
  removeAllTasks: () => void;
  removeAllCompletedTasks: () => void;
};
