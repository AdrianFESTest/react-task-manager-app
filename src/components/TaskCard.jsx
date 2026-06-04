import { Link } from "react-router-dom";
import styles from "./TaskCard.module.css";
import { memo } from "react";

function TaskCard({ task, onToggle, onRemove }) {
  function handleRemove() {
    const confirmed = window.confirm("Delete this task?");
    if (confirmed) {
      onRemove(task.id);
    }
  }

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={task.status === "done"}
            onChange={() => onToggle(task.id)}
          />
          <span>{task.status === "done" ? "Done" : "Active"}</span>
        </label>
        <span className={styles.dueDate}>{task.dueDate}</span>
      </div>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <div className={styles.actions}>
        <Link to={`/projects/${task.projectId}/tasks/${task.id}`}>Edit</Link>
        <button type="button" onClick={handleRemove}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default memo(TaskCard);
