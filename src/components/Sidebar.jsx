import { Link } from "react-router-dom";
import { useTasks } from "../context/TasksContext";
import styles from "./Sidebar.module.css";
import { useState } from "react";

function Sidebar() {
  const [name, setName] = useState("");
  const { projects, addProject, removeProject } = useTasks();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      return;
    }
    addProject(trimmedName);
    setName("");
  }

  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.logo}>Task Manager</h2>
      <nav className={styles.nav}>
        {projects.map((project) => (
          <div key={project.id} className={styles.projectRow}>
            <Link to={`/projects/${project.id}`} className={styles.projectLink}>
              {project.name}
            </Link>
            <button
              className={styles.deleteButton}
              onClick={() => removeProject(project.id)}
            >
              x
            </button>
          </div>
        ))}
      </nav>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label htmlFor="project-name">New project</label>
        <input
          type="text"
          placeholder="Project name"
          id="project-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button type="submit">Add project</button>
      </form>
    </aside>
  );
}

export default Sidebar;
