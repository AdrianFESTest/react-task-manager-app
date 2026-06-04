import styles from "./Page.module.css";

function HomePage() {
  return (
    <section className={styles.page}>
      <h1>Home</h1>
      <p>Welcome to Task Manager.</p>
    </section>
  );
}

export default HomePage;
