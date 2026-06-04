import { useParams, useSearchParams } from "react-router-dom";
import styles from "./Page.module.css";
import { useTasks } from "../context/TasksContext";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import EmptyState from "../components/EmptyState";

function ProjectPage() {
  const { id } = useParams();
  const { projects, addTask, tasks } = useTasks();
  const [searchParams, setSearchParams] = useSearchParams();
  const project = projects.find((project) => project.id === id);
  if (!project) {
    return (
      <EmptyState
        title="Project not found"
        description="This project does not exist anymore."
        actionLabel="Go home"
        to="/"
      />
    );
  }
  const filter = searchParams.get("filter") || "all";
  const projectTasks = tasks.filter((task) => task.projectId === id);
  const filteredTasks = projectTasks.filter((task) => {
    if (filter === "active") {
      return task.status === "active";
    }
    if (filter === "completed") {
      return task.status === "done";
    }
    return true;
  });
  function handleAddTask(values) {
    addTask({
      projectId: id,
      ...values,
    });
  }

  function changeFilter(nextFilter) {
    setSearchParams({ filter: nextFilter });
  }

  return (
    <section className={styles.page}>
      <h1>{project.name}</h1>
      <p>Manage tasks for this project.</p>
      <TaskForm onSubmit={handleAddTask} submitLabel="Add task" />
      <div className={styles.filters}>
        <button
          onClick={() => changeFilter("all")}
          className={filter === "all" ? styles.activeFilter : ""}
        >
          All
        </button>
        <button
          onClick={() => changeFilter("active")}
          className={filter === "active" ? styles.activeFilter : ""}
        >
          Active
        </button>
        <button
          onClick={() => changeFilter("completed")}
          className={filter === "completed" ? styles.activeFilter : ""}
        >
          Completed
        </button>
      </div>
      {filteredTasks.length === 0 ? (
        <EmptyState
          title="No tasks here"
          description="Create a task or change the current filter."
        />
      ) : (
        <TaskList tasks={filteredTasks} />
      )}
    </section>
  );
}

export default ProjectPage;
