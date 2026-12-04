import styles from "./styles.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a className={styles.logo} href="#">
          MECK<span>Posts</span>
        </a>

        <nav className={styles.nav} aria-label="Основная навигация">
          <a href="#posts">Публикации</a>
          <a href="#create">Создать пост</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
