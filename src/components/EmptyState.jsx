import { Link } from "react-router-dom";
import styles from "./EmptyState.module.css";

function EmptyState({ title, description, actionLabel, to }) {
  return (
    <div className={styles.emptyState}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {actionLabel && to && (
        <Link to={to} className={styles.action}>
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;
