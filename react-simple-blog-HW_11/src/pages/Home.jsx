import { Link } from "react-router-dom";
import styles from "./Pages.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <h1>Welcome to React Blog</h1>
      <p>Explore articles about React and frontend development.</p>
      <Link to="/articles">View Articles</Link>
    </main>
  );
}
