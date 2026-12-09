import { Link } from "react-router-dom";
import styles from "./Pages.module.css";

function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Welcome to User Directory</h1>

      <p className={styles.subtitle}>
        Discover people, explore profiles and get to know our community.
      </p>

      <Link to="/users" className={styles.button}>
        Explore Users
      </Link>
    </main>
  );
}

export default Home;
