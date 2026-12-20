import styles from "./styles.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Note App</h1>
      <span className={styles.subtitle}>Personal workspace</span>
    </header>
  );
}

export default Header;
