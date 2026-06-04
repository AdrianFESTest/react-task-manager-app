import { Routes, Route } from "react-router-dom";
import styles from "./App.module.css";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import TaskPage from "./pages/TaskPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <div className={styles.app}>
      <Sidebar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="/projects/:id/tasks/:taskId" element={<TaskPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
