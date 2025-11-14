export type InputProps = {
  tasks: string[];
  setTasks: React.Dispatch<React.SetStateAction<string[]>>;
  completedTask?: string[];
  setCompletedTask?: React.Dispatch<React.SetStateAction<string[]>>;
  message?: string;
};

export type InputCompletedProps = {
  completedTasks: string[];
  setCompletedTasks: React.Dispatch<React.SetStateAction<string[]>>;
};
