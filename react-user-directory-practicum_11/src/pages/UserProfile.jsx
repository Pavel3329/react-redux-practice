import { Link, useParams } from "react-router-dom";
import { users } from "../data/users";
import styles from "./Pages.module.css";

function UserProfile() {
  const { userId } = useParams();

  //   Number(userId) Параметры URL всегда приходят строками, а наши id в массиве — числа.
  const user = users.find((user) => user.id === Number(userId));

  console.log(userId);

  if (!user) {
    return (
      <main className={styles.container}>
        <h1 className={styles.title}>User not found</h1>
        <Link to="/users" className={styles.button}>
          Back to users
        </Link>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <div className={styles.profile}>
        <div className={styles.avatar}>{user.name.charAt(0)}</div>

        <h1 className={styles.title}>{user.name}</h1>

        <p className={styles.description}>Age: {user.age}</p>

        <p className={styles.description}>{user.bio}</p>

        <Link to="/users" className={styles.button}>
          Back to users
        </Link>
      </div>
    </main>
  );
}

export default UserProfile;

// UserProfile.jsx — вся логика динамического маршрута:
// Для поиска пользователя нам не нужен useState или useEffect. Данные уже доступны локально.

// useParams() — хук получения параметров URL, (предоставляет информацию из URL..)
// (React Router извлекает из URL значение:)
// (отвечает на вопрос: «Какие значения подставлены в динамические части)
