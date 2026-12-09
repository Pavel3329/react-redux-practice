import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.brand}>
          User Directory
        </Link>

        <div className={styles.links}>
          <Link to="/" className={styles.link}>
            Home
          </Link>
          <Link to="/users" className={styles.link}>
            Users
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

// Link — компонент React Router, -меняет URL через React Router без полной перезагрузки страницы.
// -Он только инициирует переход по адресу. (предназначен для перехода между маршрутами)
// NavLink - позволяет определить текущую страницу.
// (Специализированный вариант Link, который дополнительно сообщает, активен ли маршрут.)

// Link, -Навигация: куда перейти
// useParams()	Чтение параметров: какое значение содержится в URL.
