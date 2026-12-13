import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <NavLink
        to="/"
        end
        className={({ isActive }) => (isActive ? styles.active : styles.link)}
      >
        Home
      </NavLink>

      <NavLink
        to="/articles"
        className={({ isActive }) => (isActive ? styles.active : styles.link)}
      >
        Articles
      </NavLink>
    </nav>
  );
}

// React Router передаёт isActive, выбираем CSS-класс в зависимости от того, соответствует ли ссылка текущему маршруту.
