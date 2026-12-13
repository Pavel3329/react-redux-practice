import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import styles from "./Pages.module.css";

export default function Articles() {
  return (
    <main className={styles.page}>
      <h1>Articles</h1>

      <ul className={styles.list}>
        {articles.map((article) => (
          <li key={article.id}>
            <Link to={`/articles/${article.id}`}>{article.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

// Articles: Список
