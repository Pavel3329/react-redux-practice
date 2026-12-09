import { Link } from "react-router-dom";
import { users } from "../data/users";
import styles from "./Pages.module.css";

function Users() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Our Users</h1>

      <p className={styles.subtitle}>Meet the people in our community.</p>

      <ul className={styles.grid}>
        {users.map((user) => (
          <li key={user.id}>
            {/* формируем адрес динамически из ID каждого пользователя.  */}
            <Link to={`/user/${user.id}`} className={styles.card}>
              <div className={styles.avatar}>{user.name.charAt(0)}</div>

              <h2 className={styles.name}>{user.name}</h2>

              <span className={styles.description}>{user.bio}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Users;
