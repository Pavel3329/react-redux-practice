import { useNavigate, useParams, useLocation } from "react-router-dom";
import { articles } from "../data/articles";
import styles from "./Pages.module.css";

export default function ArticleDetails() {
  // получает параметр из URL.
  const { id } = useParams();
  // получаем функцию навигации.
  const navigate = useNavigate();
  const location = useLocation();

  // ищет соответствующую статью в массиве. - преобразуем строку в число через Number(id).
  const article = articles.find((item) => item.id === Number(id));

  if (!article) {
    return (
      <main className={styles.page}>
        <h1>Article not found</h1>
        <button onClick={() => navigate("/articles")}>Back to Articles</button>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
      <p className={styles.path}>Current path: {location.pathname}</p>

      {/* При нажатии вызываем функцию, которая переводит пользователя на страницу списка статей. */}
      <button onClick={() => navigate("/articles")}>Back</button>
    </main>
  );
}

// ArticleDetails : Одна статья

// Link	Обычная ссылка внутри приложения
// NavLink	Ссылка, для которой важно знать активное состояние
// useNavigate()	Переход по команде из JavaScript
