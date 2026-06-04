import { Link, useNavigate, useParams } from "react-router-dom";
import styles from "./Page.module.css";
import { useTasks } from "../context/TasksContext";
import TaskForm from "../components/TaskForm";
import EmptyState from "../components/EmptyState";

function TaskPage() {
  const { id, taskId } = useParams();
  const { tasks, updateTask } = useTasks();
  const navigate = useNavigate();
  const task = tasks.find((task) => task.id === taskId);
  if (!task) {
    return (
      <EmptyState
        title="Task not found"
        description="This task does not exist anymore."
        actionLabel="Back to project"
        to={`/projects/${id}`}
      />
    );
  }

  function handleSave(values) {
    updateTask(task.id, values);
    navigate(`/projects/${task.projectId}`);
  }

  return (
    <section className={styles.page}>
      <Link className={styles.backLink} to={`/projects/${task.projectId}`}>
        Back to project
      </Link>
      <h1>Edit task</h1>
      <TaskForm
        initialValues={task}
        submitLabel="Save changes"
        onSubmit={handleSave}
        onCancel={() => navigate(`/projects/${task.projectId}`)}
      />
    </section>
  );
}

export default TaskPage;
