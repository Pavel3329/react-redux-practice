import logo from "../../assets/meck-logo.svg";
import styles from "./styles.module.css";

function Post({ post, onDeletePost }) {
  return (
    <article className={styles.card}>
      <div className={styles.brand}>
        <img src={logo} alt="MECK" />
      </div>

      <div className={styles.divider} />

      <div className={styles.content}>
        <div className={styles.top}>
          <h3>{post.title}</h3>
          <span className={styles.number}>№ {post.id}</span>
        </div>

        <p className={styles.text}>{post.text}</p>

        <div className={styles.actions}>
          <button type="button" onClick={() => onDeletePost(post.id)}>
            Удалить
          </button>
        </div>
      </div>
    </article>
  );
}

export default Post;

// Post: отображает публикацию и передаёт её ID для удаления.
