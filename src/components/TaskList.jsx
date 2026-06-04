import { useTasks } from "../context/TasksContext";
import TaskCard from "./TaskCard";
import styles from "./TaskList.module.css";

function TaskList({ tasks }) {
  const { toggleTask, removeTask } = useTasks();
  return (
    <div className={styles.grid}>
      {tasks.map((task) => (
        <TaskCard
          onToggle={toggleTask}
          task={task}
          key={task.id}
          onRemove={removeTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
