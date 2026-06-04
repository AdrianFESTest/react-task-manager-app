import EmptyState from "../components/EmptyState";
import styles from "./Page.module.css";

function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="The page you are looking for does not exist."
      actionLabel="Go home"
      to="/"
    />
  );
}

export default NotFoundPage;
