import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [projects, setProjects] = useLocalStorage("projects", []);
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  const addProject = useCallback(
    (name) => {
      const newProject = {
        id: crypto.randomUUID(),
        name,
      };
      setProjects((previousProjects) => [...previousProjects, newProject]);
    },
    [setProjects],
  );

  const removeProject = useCallback(
    (projectId) => {
      setProjects((previousProjects) =>
        previousProjects.filter((project) => project.id !== projectId),
      );
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.projectId !== projectId),
      );
    },
    [setProjects, setTasks],
  );

  const addTask = useCallback(
    (draft) => {
      const newTask = {
        id: crypto.randomUUID(),
        ...draft,
        status: "active",
      };
      setTasks((previousTasks) => [...previousTasks, newTask]);
    },
    [setTasks],
  );

  const removeTask = useCallback(
    (taskId) => {
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== taskId),
      );
    },
    [setTasks],
  );

  const toggleTask = useCallback(
    (taskId) => {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                status: task.status === "done" ? "active" : "done",
              }
            : task,
        ),
      );
    },
    [setTasks],
  );

  const updateTask = useCallback(
    (taskId, updates) => {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id == taskId ? { ...task, ...updates } : task,
        ),
      );
    },
    [setTasks],
  );

  const value = useMemo(
    () => ({
      projects,
      tasks,
      addProject,
      removeProject,
      addTask,
      removeTask,
      toggleTask,
      updateTask,
    }),
    [
      projects,
      tasks,
      addProject,
      removeProject,
      addTask,
      updateTask,
      removeTask,
      toggleTask,
    ],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (context === null) {
    throw new Error("useTasks must be used inside TasksProvider");
  }
  return context;
}
